import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { bookingService, serviceService } from '../services/api';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('bookings');
  const [showServiceForm, setShowServiceForm] = useState(false);
  const [newService, setNewService] = useState({
    title: '',
    description: '',
    category: 'Development',
    price: '',
    duration: '',
    deliveryTime: '',
    revisions: 1,
    tags: ''
  });
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
      fetchData();
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const fetchData = async () => {
    try {
      const bookingsResponse = await bookingService.getBookings();
      setBookings(bookingsResponse.data.data);
    } catch (err) {
      console.error('Failed to fetch bookings:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const handleServiceSubmit = async (e) => {
    e.preventDefault();
    try {
      const submitData = {
        ...newService,
        price: Number(newService.price),
        tags: newService.tags.split(',').map(t => t.trim())
      };
      await serviceService.createService(submitData);
      alert('Service created successfully!');
      setNewService({
        title: '',
        description: '',
        category: 'Development',
        price: '',
        duration: '',
        deliveryTime: '',
        revisions: 1,
        tags: ''
      });
      setShowServiceForm(false);
      fetchUserServices();
    } catch (err) {
      alert('Failed to create service: ' + (err.response?.data?.message || 'Unknown error'));
    }
  };

  const fetchUserServices = async () => {
    try {
      const response = await serviceService.getServices({ provider: user._id });
      setServices(response.data.data);
    } catch (err) {
      console.error('Failed to fetch services:', err);
    }
  };

  const handleUpdateBookingStatus = async (bookingId, status) => {
    try {
      await bookingService.updateBookingStatus(bookingId, status);
      fetchData();
      alert('Booking status updated!');
    } catch (err) {
      alert('Failed to update booking');
    }
  };

  if (loading) {
    return <div className="text-center py-12">Loading...</div>;
  }

  const getStatusBadgeColor = (status) => {
    switch(status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'accepted': return 'bg-blue-100 text-blue-800';
      case 'in-progress': return 'bg-purple-100 text-purple-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600">Welcome, {user?.name}!</p>
          </div>
          <div className="space-x-4">
            {user?.role === 'provider' && (
              <button
                onClick={() => setShowServiceForm(!showServiceForm)}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
              >
                {showServiceForm ? 'Cancel' : '+ Create Service'}
              </button>
            )}
            <button
              onClick={handleLogout}
              className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Create Service Form */}
        {showServiceForm && user?.role === 'provider' && (
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold mb-6">Create New Service</h2>
            <form onSubmit={handleServiceSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Service Title
                  </label>
                  <input
                    type="text"
                    required
                    value={newService.title}
                    onChange={(e) => setNewService(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Category
                  </label>
                  <select
                    value={newService.category}
                    onChange={(e) => setNewService(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  >
                    <option>Development</option>
                    <option>Design</option>
                    <option>Marketing</option>
                    <option>Writing</option>
                    <option>Consulting</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Price ($)
                  </label>
                  <input
                    type="number"
                    required
                    value={newService.price}
                    onChange={(e) => setNewService(prev => ({ ...prev, price: e.target.value }))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Duration
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., 2 weeks"
                    value={newService.duration}
                    onChange={(e) => setNewService(prev => ({ ...prev, duration: e.target.value }))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Delivery Time
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., 3-5 days"
                    value={newService.deliveryTime}
                    onChange={(e) => setNewService(prev => ({ ...prev, deliveryTime: e.target.value }))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Revisions
                  </label>
                  <input
                    type="number"
                    value={newService.revisions}
                    onChange={(e) => setNewService(prev => ({ ...prev, revisions: e.target.value }))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  required
                  rows="4"
                  value={newService.description}
                  onChange={(e) => setNewService(prev => ({ ...prev, description: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  placeholder="Describe your service in detail..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tags (comma-separated)
                </label>
                <input
                  type="text"
                  value={newService.tags}
                  onChange={(e) => setNewService(prev => ({ ...prev, tags: e.target.value }))}
                  placeholder="e.g., react, nodejs, javascript"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700"
              >
                Create Service
              </button>
            </form>
          </div>
        )}

        {/* Tabs */}
        <div className="mb-6">
          <div className="flex space-x-4 border-b border-gray-300">
            <button
              onClick={() => setActiveTab('bookings')}
              className={`py-2 px-4 font-medium ${activeTab === 'bookings' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-600'}`}
            >
              Bookings
            </button>
            {user?.role === 'provider' && (
              <button
                onClick={() => setActiveTab('services')}
                className={`py-2 px-4 font-medium ${activeTab === 'services' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-600'}`}
              >
                My Services
              </button>
            )}
          </div>
        </div>

        {/* Bookings Tab */}
        {activeTab === 'bookings' && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              {user?.role === 'provider' ? 'Service Requests' : 'My Bookings'}
            </h2>
            
            {bookings.length === 0 ? (
              <div className="bg-white rounded-lg shadow p-8 text-center">
                <p className="text-gray-600">No bookings yet</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {bookings.map(booking => (
                  <div key={booking._id} className="bg-white rounded-lg shadow p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                          {booking.service?.title}
                        </h3>
                        <p className="text-sm text-gray-600">{booking.service?.category}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusBadgeColor(booking.status)}`}>
                        {booking.status}
                      </span>
                    </div>

                    <div className="space-y-2 mb-4 text-sm text-gray-600">
                      <p><strong>Amount:</strong> ${booking.amount}</p>
                      <p><strong>Payment Status:</strong> {booking.paymentStatus}</p>
                      {user?.role === 'provider' && (
                        <p><strong>Client:</strong> {booking.client?.name}</p>
                      )}
                    </div>

                    {booking.notes && (
                      <div className="bg-gray-50 p-3 rounded mb-4">
                        <p className="text-sm"><strong>Notes:</strong> {booking.notes}</p>
                      </div>
                    )}

                    {user?.role === 'provider' && booking.status === 'pending' && (
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleUpdateBookingStatus(booking._id, 'accepted')}
                          className="flex-1 bg-green-600 text-white py-1 rounded hover:bg-green-700 text-sm"
                        >
                          Accept
                        </button>
                        <button
                          onClick={() => handleUpdateBookingStatus(booking._id, 'rejected')}
                          className="flex-1 bg-red-600 text-white py-1 rounded hover:bg-red-700 text-sm"
                        >
                          Reject
                        </button>
                      </div>
                    )}

                    {user?.role === 'provider' && booking.status === 'accepted' && (
                      <button
                        onClick={() => handleUpdateBookingStatus(booking._id, 'in-progress')}
                        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                      >
                        Start Work
                      </button>
                    )}

                    {user?.role === 'provider' && booking.status === 'in-progress' && (
                      <button
                        onClick={() => handleUpdateBookingStatus(booking._id, 'completed')}
                        className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
                      >
                        Mark Complete
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Services Tab */}
        {activeTab === 'services' && user?.role === 'provider' && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">My Services</h2>
            <div className="text-center py-12 bg-white rounded-lg shadow">
              <p className="text-gray-600">Your services will appear here</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
