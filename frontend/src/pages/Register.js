import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    role: 'user'
  });
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(formData);
      toast.success('Registration successful!');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.message || 'Registration failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full">
        {/* Back to Home */}
        <Link to="/" className="inline-flex items-center text-white mb-6 hover:text-gray-200 transition">
          <span className="text-2xl mr-2">←</span>
          <span className="font-semibold">Back to Home</span>
        </Link>

        <div className="bg-white bg-opacity-10 backdrop-blur-md border border-white border-opacity-20 rounded-2xl shadow-2xl p-8 animate-fadeInUp">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold text-white mb-2">Create Account</h2>
            <p className="text-gray-200">Join our disaster response network</p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="animate-slideInLeft">
              <label className="block text-sm font-semibold text-white mb-2">Full Name</label>
              <input
                type="text"
                required
                className="w-full px-4 py-3 border border-white border-opacity-40 rounded-lg bg-white bg-opacity-90 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter your full name"
              />
            </div>

            <div className="animate-slideInRight">
              <label className="block text-sm font-semibold text-white mb-2">Email Address</label>
              <input
                type="email"
                required
                className="w-full px-4 py-3 border border-white border-opacity-40 rounded-lg bg-white bg-opacity-90 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="your@email.com"
              />
            </div>

            <div className="animate-slideInLeft delay-100">
              <label className="block text-sm font-semibold text-white mb-2">Password</label>
              <input
                type="password"
                required
                minLength="6"
                className="w-full px-4 py-3 border border-white border-opacity-40 rounded-lg bg-white bg-opacity-90 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="Minimum 6 characters"
              />
            </div>

            <div className="animate-slideInRight delay-100">
              <label className="block text-sm font-semibold text-white mb-2">Phone Number</label>
              <input
                type="tel"
                required
                className="w-full px-4 py-3 border border-white border-opacity-40 rounded-lg bg-white bg-opacity-90 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+91 1234567890"
              />
            </div>

            <div className="animate-slideInLeft delay-200">
              <label className="block text-sm font-semibold text-white mb-2">Select Your Role</label>
              <select
                required
                className="w-full px-4 py-3 border border-white border-opacity-40 rounded-lg bg-white bg-opacity-90 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              >
                <option value="user" className="bg-gray-800">Citizen - Report Disasters</option>
                <option value="admin" className="bg-gray-800">Admin - Manage System</option>
                <option value="ncc_team" className="bg-gray-800">Rescue Team - Respond to Emergencies</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-4 px-4 rounded-lg hover:from-green-600 hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-green-500 transform hover:scale-105 transition font-bold text-lg shadow-2xl"
            >
              Create Account →
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-200">
            Already have an account?{' '}
            <Link to="/login" className="text-green-300 hover:text-green-200 font-bold">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
