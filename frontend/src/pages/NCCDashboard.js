import React, { useState, useEffect, useContext, useCallback } from 'react';
import { AuthContext } from '../context/AuthContext';
import { getStorageItem, setStorageItem } from '../services/mockData';
import { toast } from 'react-toastify';

const NCCDashboard = () => {
  const { user: _user } = useContext(AuthContext);
  const [assignments, setAssignments] = useState([]);

  const loadAssignments = useCallback(() => {
    const allAssignments = getStorageItem('assignments') || [];
    const disasters = getStorageItem('disasters') || [];
    
    const myAssignments = allAssignments.map(assignment => {
      const disaster = disasters.find(d => d.id === assignment.disasterId);
      return { ...assignment, disaster };
    }).filter(a => a.disaster);

    setAssignments(myAssignments.sort((a, b) => new Date(b.assignedAt) - new Date(a.assignedAt)));
  }, []);

  useEffect(() => {
    loadAssignments();
  }, [loadAssignments]);

  const updateStatus = (assignmentId, newStatus) => {
    const allAssignments = getStorageItem('assignments') || [];
    const updated = allAssignments.map(a => 
      a.id === assignmentId ? { ...a, status: newStatus, updatedAt: new Date().toISOString() } : a
    );
    setStorageItem('assignments', updated);

    if (newStatus === 'completed') {
      const disasters = getStorageItem('disasters') || [];
      const updatedDisasters = disasters.map(d => 
        d.id === allAssignments.find(a => a.id === assignmentId)?.disasterId 
          ? { ...d, status: 'resolved' } 
          : d
      );
      setStorageItem('disasters', updatedDisasters);
    }

    toast.success(`Status updated to ${newStatus}`);
    loadAssignments();
  };

  const getStatusColor = (status) => {
    const colors = {
      assigned: 'bg-blue-100 text-blue-800',
      in_progress: 'bg-yellow-100 text-yellow-800',
      completed: 'bg-green-100 text-green-800'
    };
    return colors[status] || colors.assigned;
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto max-w-6xl">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">NCC Team Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="glass-effect rounded-lg shadow p-6">
            <h3 className="text-gray-600 text-sm font-semibold mb-2">Total Assignments</h3>
            <p className="text-3xl font-bold text-blue-600">{assignments.length}</p>
          </div>
          <div className="glass-effect rounded-lg shadow p-6">
            <h3 className="text-gray-600 text-sm font-semibold mb-2">In Progress</h3>
            <p className="text-3xl font-bold text-yellow-600">
              {assignments.filter(a => a.status === 'in_progress').length}
            </p>
          </div>
          <div className="glass-effect rounded-lg shadow p-6">
            <h3 className="text-gray-600 text-sm font-semibold mb-2">Completed</h3>
            <p className="text-3xl font-bold text-green-600">
              {assignments.filter(a => a.status === 'completed').length}
            </p>
          </div>
        </div>

        <div className="glass-effect rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">My Assignments</h2>

          {assignments.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-xl text-gray-600">No assignments yet</p>
            </div>
          ) : (
            <div className="space-y-4">
              {assignments.map((assignment) => (
                <div key={assignment.id} className="border border-gray-200 rounded-lg p-5 hover:shadow-md transition glass-effect">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-xl font-bold text-gray-800 capitalize">
                        {assignment.disaster.type} Emergency
                      </h3>
                      <p className="text-sm text-gray-600">
                        Assigned: {new Date(assignment.assignedAt).toLocaleString()}
                      </p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(assignment.status)}`}>
                      {assignment.status.replace('_', ' ')}
                    </span>
                  </div>

                  <div className="bg-red-50 p-4 rounded-lg mb-4">
                    <h4 className="font-semibold text-gray-800 mb-2">Disaster Details:</h4>
                    <p><strong>Severity:</strong> <span className="text-red-600 uppercase">{assignment.disaster.severity}</span></p>
                    <p><strong>Location:</strong> {assignment.disaster.address}</p>
                    <p><strong>Description:</strong> {assignment.disaster.description}</p>
                    {assignment.disaster.affectedPeople && (
                      <p><strong>Affected People:</strong> {assignment.disaster.affectedPeople}</p>
                    )}
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg mb-4">
                    <h4 className="font-semibold text-gray-800 mb-2">Reporter Contact:</h4>
                    <p><strong>Name:</strong> {assignment.disaster.reportedByName}</p>
                    <p><strong>Phone:</strong> <a href={`tel:${assignment.disaster.reportedByPhone}`} className="text-blue-600 hover:underline">{assignment.disaster.reportedByPhone}</a></p>
                    <p><strong>Email:</strong> <a href={`mailto:${assignment.disaster.reportedByEmail}`} className="text-blue-600 hover:underline">{assignment.disaster.reportedByEmail}</a></p>
                  </div>

                  {assignment.status !== 'completed' && (
                    <div className="flex gap-3">
                      {assignment.status === 'assigned' && (
                        <button
                          onClick={() => updateStatus(assignment.id, 'in_progress')}
                          className="flex-1 bg-yellow-600 text-white py-2 px-4 rounded-md hover:bg-yellow-700 font-semibold"
                        >
                          Start Response
                        </button>
                      )}
                      {assignment.status === 'in_progress' && (
                        <button
                          onClick={() => updateStatus(assignment.id, 'completed')}
                          className="flex-1 bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 font-semibold"
                        >
                          Mark as Completed
                        </button>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NCCDashboard;
