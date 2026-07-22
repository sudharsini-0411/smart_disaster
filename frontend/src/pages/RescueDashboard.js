import React, { useState, useEffect } from 'react';
import { getTeamTasks, updateAssignmentStatus } from '../services/api';
import socketService from '../services/socket';
import { toast } from 'react-toastify';

const RescueDashboard = () => {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTasks();

    socketService.connect();
    socketService.on('team-assigned', (data) => {
      toast.info('New assignment received!');
      fetchTasks();
    });

    return () => {
      socketService.off('team-assigned');
    };
  }, []);

  const fetchTasks = async () => {
    try {
      const data = await getTeamTasks();
      setAssignments(data.assignments);
    } catch (error) {
      toast.error('Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (assignmentId, status) => {
    try {
      await updateAssignmentStatus(assignmentId, status);
      toast.success('Status updated successfully!');
      fetchTasks();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <p className="text-xl text-gray-600">Loading tasks...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="container mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">My Rescue Tasks</h1>

        {assignments.length === 0 ? (
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <p className="text-xl text-gray-600">No assignments yet</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {assignments.map(assignment => (
              <div key={assignment._id} className="bg-white rounded-lg shadow-lg p-6">
                <div className="mb-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold capitalize">
                      {assignment.disaster.type}
                    </h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      assignment.disaster.severity === 'critical' ? 'bg-red-100 text-red-800' :
                      assignment.disaster.severity === 'high' ? 'bg-orange-100 text-orange-800' :
                      assignment.disaster.severity === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {assignment.disaster.severity}
                    </span>
                  </div>
                  
                  <p className="text-sm text-gray-600 mb-2">
                    📍 {assignment.disaster.address}
                  </p>
                  
                  <div className="text-sm text-gray-700 space-y-1">
                    <p>👥 Affected: {assignment.disaster.affectedPeople} people</p>
                    <p>📦 Resources: {assignment.disaster.requiredResources.join(', ')}</p>
                    <p>⭐ Priority: {assignment.priority}/5</p>
                  </div>

                  {assignment.disaster.description && (
                    <p className="text-sm text-gray-600 mt-2 italic">
                      {assignment.disaster.description}
                    </p>
                  )}
                </div>

                <div className="border-t pt-4">
                  <p className="text-sm font-semibold mb-3">
                    Status: <span className="text-blue-600">{assignment.status}</span>
                  </p>

                  <div className="space-y-2">
                    {assignment.status === 'pending' && (
                      <button
                        onClick={() => handleStatusUpdate(assignment._id, 'accepted')}
                        className="w-full bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700"
                      >
                        Accept Task
                      </button>
                    )}

                    {assignment.status === 'accepted' && (
                      <button
                        onClick={() => handleStatusUpdate(assignment._id, 'in_progress')}
                        className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
                      >
                        Start Task
                      </button>
                    )}

                    {assignment.status === 'in_progress' && (
                      <button
                        onClick={() => handleStatusUpdate(assignment._id, 'completed')}
                        className="w-full bg-purple-600 text-white py-2 px-4 rounded hover:bg-purple-700"
                      >
                        Complete Task
                      </button>
                    )}

                    {assignment.status === 'completed' && (
                      <div className="bg-green-100 text-green-800 py-2 px-4 rounded text-center font-semibold">
                        ✓ Completed
                      </div>
                    )}
                  </div>
                </div>

                <p className="text-xs text-gray-500 mt-4">
                  Assigned: {new Date(assignment.createdAt).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default RescueDashboard;
