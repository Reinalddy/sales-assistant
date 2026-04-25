import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import AdminRegister from './pages/AdminRegister';
import MarketingDashboard from './pages/MarketingDashboard';
import AddLead from './pages/AddLead';
import Profile from './pages/Profile';

const ProtectedRoute: React.FC<{
  children: React.ReactNode,
  allowedRole?: 'admin' | 'marketing'
}> = ({ children, allowedRole }) => {
  const { user, isAuthenticated } = useAuth();

  // if (!isAuthenticated) {
  //   return <Navigate to="/login" replace />;
  // }

  // if (allowedRole && user?.role !== allowedRole) {
  //   return <Navigate to={user?.role === 'admin' ? '/admin/dashboard' : '/marketing/dashboard'} replace />;
  // }

  return <Layout>{children}</Layout>;
};

const AppRoutes: React.FC = () => {
  const { isAuthenticated, user } = useAuth();

  return (
    <Routes>
      <Route
        path="/login"
        element={!isAuthenticated ? <Login /> : <Navigate to={user?.role === 'admin' ? '/admin/dashboard' : '/marketing/dashboard'} replace />}
      />

      {/* Admin Routes */}
      <Route
        path="/admin/dashboard"
        element={<ProtectedRoute allowedRole="admin"><AdminDashboard /></ProtectedRoute>}
      />
      <Route
        path="/admin/register"
        element={<ProtectedRoute allowedRole="admin"><AdminRegister /></ProtectedRoute>}
      />
      <Route 
        path="/admin/marketing-list" 
        element={<ProtectedRoute allowedRole="admin"><AdminDashboard /></ProtectedRoute>} 
      />
      <Route 
        path="/admin/customers" 
        element={<ProtectedRoute allowedRole="admin"><AdminDashboard /></ProtectedRoute>} 
      />
      {/* Marketing Routes */}
      <Route
        path="/marketing/dashboard"
        element={<ProtectedRoute allowedRole="marketing"><MarketingDashboard /></ProtectedRoute>}
      />
      <Route
        path="/marketing/add-lead"
        element={<ProtectedRoute allowedRole="marketing"><AddLead /></ProtectedRoute>}
      />
      <Route
        path="/marketing/leads"
        element={<ProtectedRoute allowedRole="marketing"><MarketingDashboard /></ProtectedRoute>}
      />

      {/* Shared Routes */}
      <Route
        path="/profile"
        element={<ProtectedRoute><Profile /></ProtectedRoute>}
      />

      <Route path="/" element={<Navigate to="/login" replace />} />
    </Routes>
  );
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
