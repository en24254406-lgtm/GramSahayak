import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Plus, Trash2, Upload, Loader } from "lucide-react";
import { createScheme, updateScheme, getScheme } from "../../api/schemesApi";

function SchemeForm() {
  const { schemeId } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    name_mr: "",
    description: "",
    description_mr: "",
    department: "",
    department_mr: "",
    category: "",
    category_mr: "",
    eligibility: "",
    eligibility_mr: "",
    benefits: "",
    benefits_mr: "",
    documents_required: "",
    documents_required_mr: "",
    application_process: "",
    application_process_mr: "",
    state: "",
    target_audience: "",
    official_website: "",
    application_link: "",
    start_date: "",
    deadline: "",
    image_url: "",
    status: "active",
  });

  useEffect(() => {
    if (schemeId) {
      loadScheme();
    }
  }, [schemeId]);

  const loadScheme = async () => {
    try {
      setLoading(true);
      const response = await getScheme(schemeId);
      const scheme = response.data;
      setFormData({
        name: scheme.name || "",
        name_mr: scheme.name_mr || "",
        description: scheme.description || "",
        description_mr: scheme.description_mr || "",
        department: scheme.department || "",
        department_mr: scheme.department_mr || "",
        category: scheme.category || "",
        category_mr: scheme.category_mr || "",
        eligibility: scheme.eligibility || "",
        eligibility_mr: scheme.eligibility_mr || "",
        benefits: scheme.benefits || "",
        benefits_mr: scheme.benefits_mr || "",
        documents_required: scheme.documents_required || "",
        documents_required_mr: scheme.documents_required_mr || "",
        application_process: scheme.application_process || "",
        application_process_mr: scheme.application_process_mr || "",
        state: scheme.state || "",
        target_audience: scheme.target_audience || "",
        official_website: scheme.official_website || "",
        application_link: scheme.application_link || "",
        start_date: scheme.start_date || "",
        deadline: scheme.deadline || "",
        image_url: scheme.image_url || "",
        status: scheme.status || "active",
      });
      if (scheme.image_url) {
        setImagePreview(scheme.image_url);
      }
      setError(null);
    } catch (err) {
      console.error("Error loading scheme:", err);
      setError("Failed to load scheme");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (
      !formData.name ||
      !formData.description ||
      !formData.department ||
      !formData.category ||
      !formData.eligibility ||
      !formData.documents_required ||
      !formData.application_process
    ) {
      setError("Please fill in all required fields");
      return;
    }

    try {
      setSubmitting(true);
      setError(null);

      // TODO: Handle image upload to get URL if needed
      // For now, use image_url directly if provided

      if (schemeId) {
        await updateScheme(schemeId, formData);
        alert("Scheme updated successfully");
      } else {
        await createScheme(formData);
        alert("Scheme created successfully");
      }

      navigate("/admin/manage-schemes");
    } catch (err) {
      console.error("Error submitting form:", err);
      setError(err.response?.data?.detail || "Failed to save scheme");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="flex flex-col items-center gap-3">
          <Loader className="animate-spin text-red-600" size={32} />
          <p className="text-gray-500">Loading scheme...</p>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-3xl shadow-xl p-8 space-y-8"
    >

      <h1 className="text-3xl font-bold">
        {schemeId ? "Edit Government Scheme" : "Add Government Scheme"}
      </h1>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-xl">
          {error}
        </div>
      )}

      {/* Basic Information */}

      <div>

        <h2 className="text-xl font-semibold mb-4">
          Basic Information
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          <input
            name="name"
            placeholder="Scheme Name *"
            value={formData.name}
            onChange={handleInputChange}
            className="border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-red-600"
            required
          />

          <input
            name="name_mr"
            placeholder="Scheme Name (Marathi)"
            value={formData.name_mr}
            onChange={handleInputChange}
            className="border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-red-600"
          />

          <input
            name="department"
            placeholder="Department *"
            value={formData.department}
            onChange={handleInputChange}
            className="border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-red-600"
            required
          />

          <input
            name="department_mr"
            placeholder="Department (Marathi)"
            value={formData.department_mr}
            onChange={handleInputChange}
            className="border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-red-600"
          />

          <input
            name="category"
            placeholder="Category *"
            value={formData.category}
            onChange={handleInputChange}
            className="border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-red-600"
            required
          />

          <input
            name="category_mr"
            placeholder="Category (Marathi)"
            value={formData.category_mr}
            onChange={handleInputChange}
            className="border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-red-600"
          />

          <input
            name="state"
            placeholder="State"
            value={formData.state}
            onChange={handleInputChange}
            className="border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-red-600"
          />

          <input
            name="target_audience"
            placeholder="Target Audience"
            value={formData.target_audience}
            onChange={handleInputChange}
            className="border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-red-600"
          />

          <input
            name="target_audience_mr"
            placeholder="Target Audience (Marathi)"
            value={formData.target_audience_mr}
            onChange={handleInputChange}
            className="border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-red-600"
          />

          <select
            name="status"
            value={formData.status}
            onChange={handleInputChange}
            className="border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-red-600"
          >

            <option value="active">Active</option>

            <option value="inactive">Inactive</option>

          </select>

        </div>

      </div>

      {/* Description */}

      <div>

        <h2 className="text-xl font-semibold mb-4">
          Description *
        </h2>

        <textarea
          name="description"
          rows={5}
          placeholder="Describe the scheme..."
          value={formData.description}
          onChange={handleInputChange}
          className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-red-600"
          required
        />

        <textarea
          name="description_mr"
          rows={4}
          placeholder="वर्णन (मराठी)..."
          value={formData.description_mr}
          onChange={handleInputChange}
          className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-red-600 mt-4"
        />

      </div>

      {/* Eligibility */}

      <div>

        <h2 className="text-xl font-semibold mb-4">
          Eligibility Criteria *
        </h2>

        <textarea
          name="eligibility"
          rows={4}
          placeholder="Eligibility criteria..."
          value={formData.eligibility}
          onChange={handleInputChange}
          className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-red-600"
          required
        />

        <textarea
          name="eligibility_mr"
          rows={4}
          placeholder="पात्रता निकष (मराठी)..."
          value={formData.eligibility_mr}
          onChange={handleInputChange}
          className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-red-600 mt-4"
        />

      </div>

      {/* Benefits */}

      <div>

        <h2 className="text-xl font-semibold mb-4">
          Benefits & Rewards
        </h2>

        <textarea
          name="benefits"
          rows={4}
          placeholder="Benefits provided..."
          value={formData.benefits}
          onChange={handleInputChange}
          className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-red-600"
        />

        <textarea
          name="benefits_mr"
          rows={4}
          placeholder="फायदे (मराठी)..."
          value={formData.benefits_mr}
          onChange={handleInputChange}
          className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-red-600 mt-4"
        />

      </div>

      {/* Required Documents */}

      <div>

        <h2 className="text-xl font-semibold mb-4">
          Required Documents *
        </h2>

        <textarea
          name="documents_required"
          rows={4}
          placeholder="List all required documents..."
          value={formData.documents_required}
          onChange={handleInputChange}
          className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-red-600"
          required
        />

        <textarea
          name="documents_required_mr"
          rows={4}
          placeholder="आवश्यक कागदपत्रे (मराठी)..."
          value={formData.documents_required_mr}
          onChange={handleInputChange}
          className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-red-600 mt-4"
        />

      </div>

      {/* Application Process */}

      <div>

        <h2 className="text-xl font-semibold mb-4">
          Application Process *
        </h2>

        <textarea
          name="application_process"
          rows={4}
          placeholder="Step-by-step application process..."
          value={formData.application_process}
          onChange={handleInputChange}
          className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-red-600"
          required
        />

        <textarea
          name="application_process_mr"
          rows={4}
          placeholder="अर्ज प्रक्रिया (मराठी)..."
          value={formData.application_process_mr}
          onChange={handleInputChange}
          className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-red-600 mt-4"
        />

      </div>

      {/* Official Links */}

      <div>

        <h2 className="text-xl font-semibold mb-4">
          Official Information
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          <input
            name="official_website"
            type="url"
            placeholder="Official Website URL"
            value={formData.official_website}
            onChange={handleInputChange}
            className="border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-red-600"
          />

          <input
            name="application_link"
            type="url"
            placeholder="Application Link URL"
            value={formData.application_link}
            onChange={handleInputChange}
            className="border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-red-600"
          />

          <input
            name="start_date"
            type="date"
            placeholder="Start Date"
            value={formData.start_date}
            onChange={handleInputChange}
            className="border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-red-600"
          />

          <input
            name="deadline"
            type="date"
            placeholder="Application Deadline"
            value={formData.deadline}
            onChange={handleInputChange}
            className="border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-red-600"
          />

        </div>

      </div>

      {/* Image URL */}

      <div>

        <h2 className="text-xl font-semibold mb-4">
          Banner Image URL
        </h2>

        <input
          name="image_url"
          type="url"
          placeholder="https://example.com/image.jpg"
          value={formData.image_url}
          onChange={handleInputChange}
          className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-red-600 mb-4"
        />

        {imagePreview && (
          <div className="mb-4">
            <p className="text-sm text-gray-600 mb-2">Preview:</p>
            <img
              src={imagePreview}
              alt="Preview"
              className="h-32 w-full object-cover rounded-xl"
            />
          </div>
        )}

      </div>

      {/* Buttons */}

      <div className="flex justify-end gap-5">

        <button
          type="button"
          onClick={() => navigate("/admin/manage-schemes")}
          className="border px-8 py-4 rounded-xl hover:bg-gray-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={submitting}
          className="bg-linear-to-r from-red-700 to-orange-600 text-white px-10 py-4 rounded-xl hover:opacity-90 disabled:opacity-50 flex items-center gap-2"
        >
          {submitting && <Loader className="animate-spin" size={18} />}
          {schemeId ? "Update Scheme" : "Save Scheme"}
        </button>

      </div>

    </form>
  );
}

export default SchemeForm;
