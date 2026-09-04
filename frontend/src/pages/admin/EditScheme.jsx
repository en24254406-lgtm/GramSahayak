import AdminLayout from "../../components/admin/AdminLayout";
import SchemeForm from "../../components/admin/SchemeForm";
import { useParams } from "react-router-dom";

function EditScheme() {
  const { id } = useParams();
  
  return (
    <AdminLayout>
      <SchemeForm schemeId={id} />
    </AdminLayout>
  );
}

export default EditScheme;
