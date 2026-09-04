import AdminLayout from "../../components/admin/AdminLayout";
import AnalyticsCard from "../../components/admin/AnalyticsCard";
import BarChart from "../../components/admin/BarChart";
import PieChart from "../../components/admin/PieChart";
import TopSchemes from "../../components/admin/TopSchemes";

function Analytics() {
  return (
    <AdminLayout>

      <h1 className="text-3xl font-bold mb-8">
        Analytics Dashboard
      </h1>

      <AnalyticsCards />

      <div className="grid lg:grid-cols-2 gap-8 mt-8">

        <SchemeBarChart />

        <CategoryPieChart />

      </div>

      <TopSchemes />

    </AdminLayout>
  );
}

export default Analytics;