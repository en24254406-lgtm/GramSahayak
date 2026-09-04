import DashboardLayout from "../components/dashboard/DashboardLayout";
import WelcomeCard from "../components/dashboard/WelcomeCard";
import DashboardSearch from "../components/dashboard/DashboardSearch";
import RecommendedSchemes from "../components/dashboard/RecommendedSchemes";

function Dashboard() {
  return (
    <DashboardLayout>

      <WelcomeCard />

      <DashboardSearch />

      <RecommendedSchemes />

    </DashboardLayout>
  );
}

export default Dashboard;
