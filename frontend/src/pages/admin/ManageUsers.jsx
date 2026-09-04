import AdminLayout from "../../components/admin/AdminLayout";
import UserTable from "../../components/admin/UserTable";

function ManageUsers() {
  return (
    <AdminLayout>
      <div className="space-y-8">

        <div className="flex justify-between items-center">

          <div>
            <h1 className="text-3xl font-bold">
              Manage Users
            </h1>

            <p className="text-gray-500">
              View, edit and manage registered users.
            </p>
          </div>

          <button className="bg-red-700 text-white px-5 py-3 rounded-xl">
            + Add User
          </button>

        </div>

        <UserTable />

      </div>
    </AdminLayout>
  );
}

export default ManageUsers;