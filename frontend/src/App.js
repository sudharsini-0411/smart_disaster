import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import backgroundVideo from './background/14863296_1920_1080_30fps.mp4';

import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import ReportDisaster from './pages/ReportDisaster';
import AdminDashboard from './pages/AdminDashboard';
import NCCDashboard from './pages/NCCDashboard';
import UserDashboard from './pages/UserDashboard';
import NearbyTeams from './pages/NearbyTeams';
import Profile from './pages/Profile';

const PrivateRoute = ({ children, roles }) => {
  const { user, loading } = React.useContext(AuthContext);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/" />;
  }

  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/dashboard" />;
  }

  return children;
};

const PublicRoute = ({ children }) => {
  const { user, loading } = React.useContext(AuthContext);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (user) {
    return <Navigate to="/dashboard" />;
  }

  return children;
};

const DashboardRouter = () => {
  const { user } = React.useContext(AuthContext);
  
  if (user.role === 'admin') return <AdminDashboard />;
  if (user.role === 'ncc_team') return <NCCDashboard />;
  return <UserDashboard />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App relative min-h-screen">
          <video autoPlay loop muted className="fixed top-0 left-0 w-full h-full object-cover -z-10">
            <source src={backgroundVideo} type="video/mp4" />
          </video>
          <div className="fixed top-0 left-0 w-full h-full bg-black bg-opacity-40 -z-5"></div>
          <div className="relative z-10">
          <Routes>
            <Route path="/" element={
              <PublicRoute>
                <Landing />
              </PublicRoute>
            } />
            
            <Route path="/login" element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            } />
            
            <Route path="/register" element={
              <PublicRoute>
                <Register />
              </PublicRoute>
            } />
            
            <Route path="/dashboard" element={
              <PrivateRoute>
                <>
                  <Navbar />
                  <DashboardRouter />
                </>
              </PrivateRoute>
            } />
            
            <Route path="/report" element={
              <PrivateRoute>
                <>
                  <Navbar />
                  <ReportDisaster />
                </>
              </PrivateRoute>
            } />
            
            <Route path="/admin" element={
              <PrivateRoute roles={['admin']}>
                <>
                  <Navbar />
                  <AdminDashboard />
                </>
              </PrivateRoute>
            } />
            
            <Route path="/ncc" element={
              <PrivateRoute roles={['ncc_team']}>
                <>
                  <Navbar />
                  <NCCDashboard />
                </>
              </PrivateRoute>
            } />
            
            <Route path="/nearby-teams" element={
              <PrivateRoute>
                <>
                  <Navbar />
                  <NearbyTeams />
                </>
              </PrivateRoute>
            } />
            
            <Route path="/profile" element={
              <PrivateRoute>
                <>
                  <Navbar />
                  <Profile />
                </>
              </PrivateRoute>
            } />
          </Routes>
          <ToastContainer position="top-right" autoClose={3000} />
          </div>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
