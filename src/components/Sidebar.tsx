import React from 'react';
import { NavLink } from 'react-router';
import {
  LayoutDashboard,
  UserPlus,
  Users,
  ClipboardList,
  LogOut,
  UserCircle,
  X
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface SidebarProps {
  onClose?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ onClose }) => {
  const { user, logout } = useAuth();

  const adminLinks = [
    { to: '/admin/dashboard', icon: <LayoutDashboard size={20} />, label: 'Admin Dashboard' },
    { to: '/admin/register', icon: <UserPlus size={20} />, label: 'Add Marketing' },
    { to: '/admin/marketing-list', icon: <Users size={20} />, label: 'Marketing List' },
    { to: '/admin/customers', icon: <ClipboardList size={20} />, label: 'Customer List' },
  ];

  const marketingLinks = [
    { to: '/marketing/dashboard', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
    { to: '/marketing/add-lead', icon: <ClipboardList size={20} />, label: 'Input Lead' },
    { to: '/marketing/leads', icon: <ClipboardList size={20} />, label: 'My Leads' },
  ];

  const links = user?.role === 'admin' ? adminLinks : adminLinks;

  return (
    <div className="flex flex-col h-full bg-white border-r border-gray-200 w-64">
      <div className="p-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-primary flex items-center gap-2">
          <ClipboardList className="text-primary" />
          Sales Assistant
        </h1>
        {onClose && (
          <button
            onClick={onClose}
            className="lg:hidden p-2 hover:bg-gray-100 rounded-lg text-gray-500"
          >
            <X size={20} />
          </button>
        )}
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4 overflow-y-auto">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive
                ? 'bg-primary text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-100'
              }`
            }
          >
            {link.icon}
            <span className="font-medium">{link.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-100">
        <NavLink
          to="/profile"
          onClick={onClose}
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors mb-2 ${isActive ? 'bg-gray-100 text-primary' : 'text-gray-600 hover:bg-gray-100'
            }`
          }
        >
          <UserCircle size={20} />
          <span className="font-medium">Profile</span>
        </NavLink>
        <button
          onClick={() => {
            logout();
            if (onClose) onClose();
          }}
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition-colors w-full text-left"
        >
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
