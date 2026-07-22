import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';

const Profile = () => {
  const { user } = useContext(AuthContext);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Update user profile logic here
    toast.success('Profile updated successfully!');
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto max-w-2xl">
        <div className="glass-effect rounded-lg shadow-2xl p-8 animate-fadeInUp">
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">👤</div>
            <h1 className="text-3xl font-bold text-gray-800">My Profile</h1>
          </div>

          {!isEditing ? (
            <div className="space-y-4">
              <div className="bg-white bg-opacity-50 p-4 rounded-lg">
                <label className="block text-sm font-medium text-gray-600">Name</label>
                <p className="text-lg font-semibold text-gray-800">{user?.name}</p>
              </div>
              <div className="bg-white bg-opacity-50 p-4 rounded-lg">
                <label className="block text-sm font-medium text-gray-600">Email</label>
                <p className="text-lg font-semibold text-gray-800">{user?.email}</p>
              </div>
              <div className="bg-white bg-opacity-50 p-4 rounded-lg">
                <label className="block text-sm font-medium text-gray-600">Phone</label>
                <p className="text-lg font-semibold text-gray-800">{user?.phone || 'Not provided'}</p>
              </div>
              <div className="bg-white bg-opacity-50 p-4 rounded-lg">
                <label className="block text-sm font-medium text-gray-600">Role</label>
                <p className="text-lg font-semibold text-gray-800 capitalize">{user?.role}</p>
              </div>
              <button
                onClick={() => setIsEditing(true)}
                className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 transform hover:scale-105 transition font-semibold"
              >
                Edit Profile
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Name</label>
                <input
                  type="text"
                  required
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <input
                  type="email"
                  required
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Phone</label>
                <input
                  type="tel"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
              <div className="flex gap-4">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 transform hover:scale-105 transition font-semibold"
                >
                  Save Changes
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="flex-1 bg-gray-500 text-white py-3 px-4 rounded-md hover:bg-gray-600 transform hover:scale-105 transition font-semibold"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
