import Sidebar from "./Sidebar";
import DashboardNavbar from "./DashboardNavbar";

function DashboardLayout({ children }) {
  return (
    <div className="bg-gray-100 min-h-screen flex">

      <Sidebar />

      <div className="flex-1">

        <DashboardNavbar />

        <main className="p-8">
          {children}
        </main>

      </div>

    </div>
  );
}

export default DashboardLayout;