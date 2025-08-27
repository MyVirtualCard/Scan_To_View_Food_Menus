import { useEffect } from "react";

const Dashboard = ({ user }) => {
  const stats = [
    { title: "Total Shops", value: 1 },
    { title: "Categories", value: 20 },
    { title: "Items", value: 30 },
    { title: "Orders", value: 5 },
    { title: "Enquiries", value: 2 },
  ];

  return (
    <div className="p-0 space-y-2">
      {/* Page Title */}
      <h1 className="text-2xl font-bold text-gray-800">
        {user?.firstname} Dashboard
      </h1>

      {/* Top Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 place-items-center place-content-center">
        {stats.map((s, i) => (
          <div
            key={i}
            className="bg-white shadow-md rounded-2xl p-4 text-center hover:shadow-lg transition"
          >
            <h2 className="text-3xl font-extrabold text-indigo-600">
              {s.value}
            </h2>
            <p className="text-gray-600 text-sm">{s.title}</p>
          </div>
        ))}
      </div>

      {/* Orders Overview (Placeholder Graph Box) */}
      <div className="bg-white shadow-md rounded-2xl p-6">
        <h2 className="text-lg font-semibold mb-4 text-gray-800">
          Orders Overview
        </h2>
        <div className="h-48 flex items-center justify-center text-gray-400 border border-dashed rounded-lg">
          📈 Graph/Chart Here
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
