import React from 'react';
import { 
  Users, 
  BarChart3, 
  TrendingUp, 
  Download,
  MoreVertical,
  Plus
} from 'lucide-react';
import { Link } from 'react-router';

const AdminDashboard: React.FC = () => {
  const stats = [
    { label: 'Total Marketing', value: '12', icon: <Users className="text-blue-600" />, bg: 'bg-blue-50' },
    { label: 'Total Leads', value: '450', icon: <BarChart3 className="text-indigo-600" />, bg: 'bg-indigo-50' },
    { label: 'Conversion Rate', value: '18.5%', icon: <TrendingUp className="text-emerald-600" />, bg: 'bg-emerald-50' },
    { label: 'Total Revenue', value: '$1.2M', icon: <div className="text-green-600 font-bold">$</div>, bg: 'bg-green-50' },
  ];

  const marketingPerformance = [
    { id: 1, name: 'Rein', email: 'rein@example.com', leads: 45, closing: 12, performance: '85%' },
    { id: 2, name: 'Budi', email: 'budi@example.com', leads: 38, closing: 8, performance: '72%' },
    { id: 3, name: 'Siti', email: 'siti@example.com', leads: 52, closing: 15, performance: '92%' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Admin Overview</h1>
          <p className="text-gray-500 text-sm">Monitor system performance and marketing activity.</p>
        </div>
        <div className="flex gap-3">
          <button className="inline-flex items-center gap-2 bg-white text-gray-700 px-4 py-2 rounded-lg font-bold border border-gray-200 hover:bg-gray-50 transition-all shadow-sm">
            <Download size={18} />
            Export Excel
          </button>
          <Link 
            to="/admin/register"
            className="inline-flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
          >
            <Plus size={18} />
            Add Marketing
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className={`w-12 h-12 ${stat.bg} rounded-xl flex items-center justify-center mb-4`}>
              {stat.icon}
            </div>
            <p className="text-gray-500 text-sm font-medium">{stat.label}</p>
            <h3 className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">Marketing Performance</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase font-bold">
              <tr>
                <th className="px-6 py-4">Marketing Name</th>
                <th className="px-6 py-4">Leads</th>
                <th className="px-6 py-4">Total Closing</th>
                <th className="px-6 py-4">Efficiency</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {marketingPerformance.map((staff) => (
                <tr key={staff.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                        {staff.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 leading-none">{staff.name}</p>
                        <p className="text-xs text-gray-500 mt-1">{staff.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{staff.leads}</td>
                  <td className="px-6 py-4 font-bold text-emerald-600">{staff.closing}</td>
                  <td className="px-6 py-4">
                    <div className="w-full bg-gray-100 rounded-full h-2 max-w-[100px]">
                      <div 
                        className="bg-primary h-2 rounded-full" 
                        style={{ width: staff.performance }}
                      ></div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-gray-400 hover:text-gray-600 transition-colors">
                      <MoreVertical size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
