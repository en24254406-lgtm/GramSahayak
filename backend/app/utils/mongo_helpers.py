def serialize_document(document: dict, exclude: set[str] | None = None) -> dict:
    if not document:
        return document

    data = document.copy()
    data["id"] = str(data.pop("_id"))

    # Handle nested structure from MongoDB and convert to flat structure
    if "schemeName" in data:
        if isinstance(data["schemeName"], dict):
            data["name"] = data["schemeName"].get("en", "")
            data["name_mr"] = data["schemeName"].get("mr", "")
        else:
            data["name"] = data["schemeName"]
        data.pop("schemeName", None)

    if "department" in data and isinstance(data["department"], dict):
        data["department"] = data["department"].get("en", "")
        data["department_mr"] = data["department"].get("mr", "")

    if "category" in data and isinstance(data["category"], dict):
        data["category"] = data["category"].get("en", "")
        data["category_mr"] = data["category"].get("mr", "")

    if "description" in data and isinstance(data["description"], dict):
        data["description"] = data["description"].get("en", "")
        data["description_mr"] = data["description"].get("mr", "")

    if "eligibility" in data and isinstance(data["eligibility"], dict):
        data["eligibility"] = data["eligibility"].get("en", "")
        data["eligibility_mr"] = data["eligibility"].get("mr", "")

    if "benefits" in data and isinstance(data["benefits"], dict):
        data["benefits"] = data["benefits"].get("en", "")
        data["benefits_mr"] = data["benefits"].get("mr", "")

    if "requiredDocuments" in data and isinstance(data["requiredDocuments"], dict):
        data["documents_required"] = data["requiredDocuments"].get("en", "")
        data["documents_required_mr"] = data["requiredDocuments"].get("mr", "")
        data.pop("requiredDocuments", None)

    if "applicationProcess" in data and isinstance(data["applicationProcess"], dict):
        data["application_process"] = data["applicationProcess"].get("en", "")
        data["application_process_mr"] = data["applicationProcess"].get("mr", "")
        data.pop("applicationProcess", None)

    if "targetAudience" in data and isinstance(data["targetAudience"], dict):
        data["target_audience"] = data["targetAudience"].get("en", "")
        data["target_audience_mr"] = data["targetAudience"].get("mr", "")
        data.pop("targetAudience", None)

    # Ensure flat structure exists
    if "name" not in data:
        data["name"] = ""
    if "description" not in data:
        data["description"] = ""
    if "department" not in data:
        data["department"] = ""
    if "category" not in data:
        data["category"] = ""
    if "eligibility" not in data:
        data["eligibility"] = ""
    if "benefits" not in data:
        data["benefits"] = ""
    if "documents_required" not in data:
        data["documents_required"] = ""
    if "application_process" not in data:
        data["application_process"] = ""
    if "status" not in data:
        data["status"] = "active"

    # Handle array fields that might be nested
    if "eligibility" in data and isinstance(data["eligibility"], list):
        data["eligibility"] = "\n".join(data["eligibility"])

    if "benefits" in data and isinstance(data["benefits"], list):
        data["benefits"] = "\n".join(data["benefits"])

    if "documents_required" in data and isinstance(data["documents_required"], list):
        data["documents_required"] = "\n".join(data["documents_required"])

    if "application_process" in data and isinstance(data["application_process"], list):
        data["application_process"] = "\n".join(data["application_process"])

    if exclude:
        for field in exclude:
            data.pop(field, None)

    return data
