import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", views: 1200 },
  { month: "Feb", views: 1800 },
  { month: "Mar", views: 2500 },
  { month: "Apr", views: 2100 },
  { month: "May", views: 3000 },
  { month: "Jun", views: 3400 },
];

function SchemeBarChart() {
  return (
    <div className="bg-white rounded-2xl shadow p-6 h-87.5">
      <h2 className="text-xl font-bold mb-6">
        Monthly Views
      </h2>

      <ResponsiveContainer width="100%" height="90%">
        <BarChart data={data}>
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="views" fill="#dc2626" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default SchemeBarChart;