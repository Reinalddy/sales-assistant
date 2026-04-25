import React from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  User, 
  Mail, 
  Phone, 
  Shield, 
  Trophy,
  Calendar
} from 'lucide-react';

const Profile: React.FC = () => {
  const { user } = useAuth();

  const infoItems = [
    { label: 'Full Name', value: user?.name, icon: <User size={20} className="text-gray-400" /> },
    { label: 'Email Address', value: user?.email, icon: <Mail size={20} className="text-gray-400" /> },
    { label: 'Phone Number', value: user?.phone, icon: <Phone size={20} className="text-gray-400" /> },
    { label: 'Role Access', value: user?.role, icon: <Shield size={20} className="text-gray-400" />, capitalize: true },
    { label: 'Member Since', value: 'January 2024', icon: <Calendar size={20} className="text-gray-400" /> },
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">My Profile</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Card */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
            <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center text-primary text-4xl font-bold mx-auto mb-4 border-2 border-primary/20">
              {user?.name.charAt(0)}
            </div>
            <h2 className="text-xl font-bold text-gray-900">{user?.name}</h2>
            <p className="text-gray-500 text-sm capitalize mb-6">{user?.role}</p>
            
            <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-100">
              <div className="flex items-center justify-center gap-2 text-emerald-700 font-bold mb-1">
                <Trophy size={18} />
                <span>Closing Achievement</span>
              </div>
              <p className="text-3xl font-black text-emerald-600">{user?.total_closing || 0}</p>
              <p className="text-xs text-emerald-600/70 font-medium uppercase tracking-wider">Total Deals</p>
            </div>
          </div>
        </div>

        {/* Info List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100 bg-gray-50/50">
              <h3 className="font-bold text-gray-900 text-lg">Personal Information</h3>
            </div>
            <div className="divide-y divide-gray-100">
              {infoItems.map((item, i) => (
                <div key={i} className="p-6 flex items-start gap-4">
                  <div className="mt-1">{item.icon}</div>
                  <div>
                    <p className="text-sm font-bold text-gray-500 uppercase tracking-tight">{item.label}</p>
                    <p className={`text-lg font-medium text-gray-900 ${item.capitalize ? 'capitalize' : ''}`}>
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-gray-900">Security</h3>
              <p className="text-sm text-gray-500">Update your password or account security settings.</p>
            </div>
            <button className="px-4 py-2 border border-gray-200 rounded-lg font-bold text-gray-700 hover:bg-gray-50 transition-all">
              Change Password
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
