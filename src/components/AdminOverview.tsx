import { Package, DollarSign, TrendingUp, Users } from "lucide-react";

export function AdminOverview() {
  const stats = [
    { label: "Total Machines", value: "3", icon: Package, color: "bg-indigo-100 text-indigo-600" },
    { label: "Active Users", value: "12", icon: Users, color: "bg-green-100 text-green-600" },
    { label: "Total Revenue", value: "$2,450", icon: DollarSign, color: "bg-purple-100 text-purple-600" },
    { label: "Growth Rate", value: "+18%", icon: TrendingUp, color: "bg-blue-100 text-blue-600" },
  ];

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Admin Overview</h1>
        <p className="text-gray-600">Monitor platform metrics and activity</p>
      </div>

      <div className="grid grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl font-semibold text-gray-900">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="font-semibold text-gray-900 mb-4">Recent Activity</h2>
        <div className="space-y-3">
          {[
            { action: "Machine registered", machine: "Office Lobby", time: "2 hours ago" },
            { action: "Product updated", machine: "Hotel Suite 402", time: "4 hours ago" },
            { action: "Machine went offline", machine: "Airport Terminal C", time: "6 hours ago" },
          ].map((activity, i) => (
            <div key={i} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
              <div>
                <div className="font-medium text-gray-900">{activity.action}</div>
                <div className="text-sm text-gray-600">{activity.machine}</div>
              </div>
              <div className="text-sm text-gray-500">{activity.time}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
