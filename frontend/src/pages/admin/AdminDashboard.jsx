import { useState, useEffect } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import { useTranslation } from "react-i18next";
import { getVisitorStats } from "../../api/analyticsApi";
import { Users, TrendingUp, Calendar, Eye } from "lucide-react";

function AdminDashboard() {
  const { t } = useTranslation();
  const [visitorStats, setVisitorStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadVisitorStats = async () => {
      try {
        const res = await getVisitorStats();
        setVisitorStats(res.data);
      } catch (err) {
        console.error("Failed to load visitor stats", err);
      } finally {
        setLoading(false);
      }
    };
    loadVisitorStats();
  }, []);
  
  return (
    <AdminLayout>

      {/* Visitor Statistics */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-6 text-gray-900">Visitor Statistics</h2>
        
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
          </div>
        ) : visitorStats ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Total Visitors */}
            <div className="bg-gradient-to-br from-red-600 to-red-700 rounded-2xl p-6 text-white shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-red-100 text-sm font-medium">Total Visitors</p>
                  <p className="text-4xl font-bold mt-2">{visitorStats.total_visitors}</p>
                </div>
                <div className="bg-white/20 rounded-full p-3">
                  <Users size={28} />
                </div>
              </div>
            </div>

            {/* Today's Visitors */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm font-medium">Today's Visitors</p>
                  <p className="text-4xl font-bold mt-2 text-gray-900">{visitorStats.today_visitors}</p>
                </div>
                <div className="bg-red-100 rounded-full p-3">
                  <Calendar size={28} className="text-red-600" />
                </div>
              </div>
            </div>

            {/* This Week */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm font-medium">This Week</p>
                  <p className="text-4xl font-bold mt-2 text-gray-900">{visitorStats.week_visitors}</p>
                </div>
                <div className="bg-orange-100 rounded-full p-3">
                  <TrendingUp size={28} className="text-orange-600" />
                </div>
              </div>
            </div>

            {/* This Month */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm font-medium">This Month</p>
                  <p className="text-4xl font-bold mt-2 text-gray-900">{visitorStats.month_visitors}</p>
                </div>
                <div className="bg-blue-100 rounded-full p-3">
                  <Eye size={28} className="text-blue-600" />
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-gray-50 rounded-2xl p-8 text-center text-gray-500">
            Failed to load visitor statistics
          </div>
        )}
      </div>

      {/* Daily Stats Chart */}
      {visitorStats && visitorStats.daily_stats && (
        <div className="mb-8">
          <h3 className="text-xl font-bold mb-4 text-gray-900">Last 7 Days</h3>
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-end justify-between h-48 gap-4">
              {visitorStats.daily_stats.map((day, index) => {
                const maxCount = Math.max(...visitorStats.daily_stats.map(d => d.count));
                const height = maxCount > 0 ? (day.count / maxCount) * 100 : 0;
                return (
                  <div key={index} className="flex-1 flex flex-col items-center">
                    <div className="w-full bg-gray-100 rounded-t-lg relative" style={{ height: '100%' }}>
                      <div 
                        className="absolute bottom-0 w-full bg-gradient-to-t from-red-600 to-orange-500 rounded-t-lg transition-all duration-500"
                        style={{ height: `${height}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">{day.count}</p>
                    <p className="text-xs text-gray-400">{new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' })}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow p-8">

        <h2 className="text-2xl font-bold mb-6">
          {t("admin.recentSchemes")}
        </h2>

        <p className="text-gray-600">
          Welcome to the admin dashboard. Use the sidebar to manage schemes, users, and notifications.
        </p>

      </div>

    </AdminLayout>
  );
}

export default AdminDashboard;
