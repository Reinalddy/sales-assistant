import React from 'react';
import { 
  Users, 
  TrendingUp, 
  CheckCircle2, 
  Clock,
  ArrowRight,
  Plus
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router';

const MarketingDashboard: React.FC = () => {
  const { user } = useAuth();

  // Mock data for display
  const stats = [
    { label: 'Total Leads', value: '124', icon: <Users className="text-blue-600" />, bg: 'bg-blue-50' },
    { label: 'Closing Rate', value: '24%', icon: <TrendingUp className="text-green-600" />, bg: 'bg-green-50' },
    { label: 'Deals Closed', value: user?.total_closing || '28', icon: <CheckCircle2 className="text-emerald-600" />, bg: 'bg-emerald-50' },
    { label: 'Pending', value: '12', icon: <Clock className="text-amber-600" />, bg: 'bg-amber-50' },
  ];

  const recentLeads = [
    { id: 1, name: 'Budi Santoso', status: 'pending', needs: 'Rumah Tipe 36', date: '2024-03-25' },
    { id: 2, name: 'Siti Aminah', status: 'closing', needs: 'Apartemen Studio', date: '2024-03-24' },
    { id: 3, name: 'Andi Wijaya', status: 'failed', needs: 'Ruko 2 Lantai', date: '2024-03-23' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Marketing Dashboard</h1>
          <p className="text-gray-500 text-sm">Track your progress and manage your customers.</p>
        </div>
        <Link 
          to="/marketing/add-lead"
          className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 w-fit"
        >
          <Plus size={20} />
          Insert Data Customer
        </Link>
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
          <h2 className="text-lg font-bold text-gray-900">Recent Leads</h2>
          <Link to="/marketing/leads" className="text-primary text-sm font-bold flex items-center gap-1 hover:underline">
            View All <ArrowRight size={16} />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase font-bold">
              <tr>
                <th className="px-6 py-4">Customer Name</th>
                <th className="px-6 py-4">Needs</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {recentLeads.map((lead) => (
                <tr key={lead.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">{lead.name}</td>
                  <td className="px-6 py-4 text-gray-600">{lead.needs}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize
                      ${lead.status === 'closing' ? 'bg-green-100 text-green-800' : 
                        lead.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 
                        'bg-red-100 text-red-800'}
                    `}>
                      {lead.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-500 text-sm">{lead.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MarketingDashboard;
