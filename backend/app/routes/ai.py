import httpx
from fastapi import APIRouter, HTTPException, Body
from app.database.database import schemes_collection
from app.utils.mongo_helpers import serialize_document
from app.config.settings import GEMINI_API_KEY

router = APIRouter(prefix="/ai", tags=["AI"])


@router.post("/recommend-schemes")
async def recommend_schemes(request: dict = Body(...)):
    """
    Get AI-powered scheme recommendations using Gemini API
    """
    try:
        from app.database.database import schemes_collection
        
        if schemes_collection is None:
            return {
                "message": "Database not connected. Please check MongoDB connection.",
                "schemes": []
            }
        
        profile = request.get("profile", {})
        current_scheme = request.get("currentScheme")
        
        if not GEMINI_API_KEY or GEMINI_API_KEY == "your_gemini_api_key_here":
            # Fallback to basic matching if API key is not configured
            return await basic_recommendation(profile or {}, current_scheme)
        
        # Fetch all schemes for AI analysis
        schemes = []
        cursor = schemes_collection.find()
        
        async for scheme in cursor:
            schemes.append(serialize_document(scheme))
        
        # Prepare the prompt for Gemini
        prompt = f"""
        You are an expert government scheme recommendation system. Based on the user profile below, recommend the most suitable government schemes from the provided list.
        
        User Profile:
        - Name: {profile.get('name', '')}
        - Age: {profile.get('age', '')}
        - Area/District: {profile.get('area', '')}
        - Occupation: {profile.get('occupation', '')}
        - Annual Income: {profile.get('income', '')}
        
        Current Scheme being viewed: {current_scheme.get('name', '')} if current_scheme else 'None'
        
        Available Schemes:
        {format_schemes_for_ai(schemes)}
        
        Please analyze the user's profile and recommend the top 3-5 most relevant schemes. Consider factors like:
        1. Age eligibility
        2. Income criteria
        3. Occupation relevance
        4. Geographic location (area/district)
        5. Scheme category and target audience
        
        Return your response in the following JSON format:
        {{
            "message": "Brief explanation of recommendations",
            "schemes": [
                {{
                    "id": "scheme_id",
                    "name": "Scheme Name",
                    "match_score": 85,
                    "reason": "Brief reason why this scheme matches"
                }}
            ]
        }}
        
        Only return the JSON, no additional text.
        """
        
        # Call Gemini API
        async with httpx.AsyncClient() as client:
            response = await client.post(
                f"https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key={GEMINI_API_KEY}",
                json={
                    "contents": [{
                        "parts": [{
                            "text": prompt
                        }]
                    }]
                },
                timeout=30.0
            )
            
            if response.status_code != 200:
                raise HTTPException(status_code=500, detail="Failed to get AI recommendations")
            
            data = response.json()
            
            # Extract the AI response
            try:
                ai_text = data["candidates"][0]["content"]["parts"][0]["text"]
                # Parse the JSON response from AI
                import json
                import re
                
                # Extract JSON from the response
                json_match = re.search(r'\{[\s\S]*\}', ai_text)
                if json_match:
                    ai_response = json.loads(json_match.group())
                    
                    # Get full scheme details for recommended IDs
                    recommended_schemes = []
                    for rec in ai_response.get("schemes", []):
                        scheme = next((s for s in schemes if s["id"] == rec["id"]), None)
                        if scheme:
                            recommended_schemes.append(scheme)
                    
                    return {
                        "message": ai_response.get("message", "Here are your personalized scheme recommendations"),
                        "schemes": recommended_schemes[:5]  # Limit to 5 schemes
                    }
                else:
                    raise HTTPException(status_code=500, detail="Invalid AI response format")
                    
            except (KeyError, IndexError, json.JSONDecodeError) as e:
                print(f"Error parsing AI response: {e}")
                # Fallback to basic recommendation
                return await basic_recommendation(profile, current_scheme)
                
    except Exception as e:
        print(f"Error in AI recommendation: {e}")
        # Fallback to basic recommendation on any error
        return await basic_recommendation(profile, current_scheme)


def format_schemes_for_ai(schemes):
    """Format schemes list for AI analysis"""
    formatted = ""
    for scheme in schemes[:20]:  # Limit to 20 schemes to avoid token limits
        formatted += f"""
        - ID: {scheme.get('id')}
        - Name: {scheme.get('name')}
        - Category: {scheme.get('category')}
        - Department: {scheme.get('department')}
        - Eligibility: {scheme.get('eligibility', '')[:200]}
        - Target Audience: {scheme.get('target_audience', '')}
        - Benefits: {scheme.get('benefits', '')[:100]}
        """
    return formatted


async def basic_recommendation(profile, current_scheme):
    """
    Fallback basic recommendation logic when AI is not available
    """
    try:
        from app.database.database import schemes_collection
        
        if schemes_collection is None:
            return {
                "message": "Database not connected. Please check MongoDB connection.",
                "schemes": []
            }
        
        # Fetch all schemes
        schemes = []
        cursor = schemes_collection.find()
        
        async for scheme in cursor:
            schemes.append(serialize_document(scheme))
        
        print(f"DEBUG: Total schemes fetched: {len(schemes)}")
        print(f"DEBUG: Profile: {profile}")
        
        # Simple matching logic
        if not profile:
            profile = {}
        profile_area = profile.get('area', '').lower()
        profile_occupation = profile.get('occupation', '').lower()
        profile_income = float(profile.get('income', 0)) if profile.get('income') else 0
        profile_age = int(profile.get('age', 0)) if profile.get('age') else 0
        
        scored_schemes = []
        
        for scheme in schemes:
            # Skip current scheme
            if current_scheme and scheme.get('id') == current_scheme.get('id'):
                continue
                
            score = 1  # Base score for all schemes
            scheme_text = f"{scheme.get('name', '')} {scheme.get('category', '')} {scheme.get('department', '')} {scheme.get('eligibility', '')} {scheme.get('target_audience', '')} {scheme.get('benefits', '')}".lower()
            
            # Area matching (more lenient)
            if profile_area and any(word in scheme_text for word in profile_area.split()):
                score += 2
            
            # Occupation matching (more lenient)
            if profile_occupation and any(word in scheme_text for word in profile_occupation.split()):
                score += 2
            
            # Age-based matching
            if profile_age:
                if profile_age <= 18 and any(word in scheme_text for word in ['student', 'school', 'college', 'youth', 'education', 'girl', 'child', 'minor']):
                    score += 2
                elif profile_age >= 60 and any(word in scheme_text for word in ['senior', 'pension', 'old age', 'elderly']):
                    score += 2
                elif 18 <= profile_age <= 30 and any(word in scheme_text for word in ['savings', 'investment', 'tax', 'income', 'account']):
                    score += 1
                elif 30 <= profile_age <= 50 and any(word in scheme_text for word in ['savings', 'investment', 'tax', 'family', 'income']):
                    score += 1
            
            # Income-based matching
            if profile_income <= 50000 and any(word in scheme_text for word in ['low income', 'bpl', 'economically weaker', 'poverty', 'savings', 'small', 'account']):
                score += 1
            elif profile_income > 50000 and any(word in scheme_text for word in ['investment', 'tax', 'savings', 'certificate']):
                score += 1
            
            # Category-based matching
            scheme_category = scheme.get('category', '').lower()
            if 'savings' in scheme_category or 'investment' in scheme_category:
                score += 1
            
            scored_schemes.append((scheme, score))
        
        # Sort by score and get top recommendations
        scored_schemes.sort(key=lambda x: x[1], reverse=True)
        recommended_schemes = [scheme for scheme, score in scored_schemes[:5]]
        
        print(f"DEBUG: Scored schemes: {len(scored_schemes)}")
        print(f"DEBUG: Recommended schemes: {len(recommended_schemes)}")
        if scored_schemes:
            print(f"DEBUG: Top score: {scored_schemes[0][1]}")
        
        return {
            "message": "Here are some schemes that may match your profile based on basic criteria matching.",
            "schemes": recommended_schemes
        }
        
    except Exception as e:
        print(f"Error in basic recommendation: {e}")
        return {
            "message": "Unable to generate recommendations at this time. Please try again later.",
            "schemes": []
        }