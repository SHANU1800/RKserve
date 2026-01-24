import { useState, useEffect } from 'react';
import './App.css';

const API_BASE_URL = 'http://localhost:5000/api';

function App() {
  const [serverStatus, setServerStatus] = useState('checking...');
  const [users, setUsers] = useState([]);
  const [services, setServices] = useState([]);
  const [newUser, setNewUser] = useState({ name: '', email: '', password: '', role: 'customer' });
  const [newService, setNewService] = useState({ title: '', description: '', price: '', category: '', provider: '' });
  const [loading, setLoading] = useState(false);

  // Check server health on mount
  useEffect(() => {
    checkServerHealth();
    fetchUsers();
    fetchServices();
  }, []);

  const checkServerHealth = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/health`);
      if (response.ok) {
        setServerStatus('✅ Connected');
      } else {
        setServerStatus('❌ Server error');
      }
    } catch (error) {
      setServerStatus('❌ Connection failed');
      console.error('Server health check failed:', error);
    }
  };

  // Fetch all users
  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/users`);
      if (response.ok) {
        const data = await response.json();
        setUsers(data);
      }
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch all services
  const fetchServices = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/services`);
      if (response.ok) {
        const data = await response.json();
        setServices(data);
      }
    } catch (error) {
      console.error('Error fetching services:', error);
    }
  };

  // Create new user
  const handleCreateUser = async (e) => {
    e.preventDefault();
    if (!newUser.name || !newUser.email || !newUser.password) {
      alert('Please fill all fields');
      return;
    }
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newUser),
      });
      const data = await response.json();
      if (response.ok) {
        alert('✅ User created successfully!');
        setNewUser({ name: '', email: '', password: '', role: 'customer' });
        fetchUsers();
      } else {
        alert(`❌ Error: ${data.error}`);
      }
    } catch (error) {
      alert('Error creating user: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  // Create new service
  const handleCreateService = async (e) => {
    e.preventDefault();
    if (!newService.title || !newService.description || !newService.price || !newService.category || !newService.provider) {
      alert('Please fill all fields');
      return;
    }
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/services`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...newService, price: parseFloat(newService.price) }),
      });
      const data = await response.json();
      if (response.ok) {
        alert('✅ Service created successfully!');
        setNewService({ title: '', description: '', price: '', category: '', provider: '' });
        fetchServices();
      } else {
        alert(`❌ Error: ${data.error}`);
      }
    } catch (error) {
      alert('Error creating service: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-blue-400 mb-4">RKserve - Full Stack Testing</h1>
          <div className="flex items-center gap-4 mb-4">
            <span className="text-lg font-semibold">Server Status:</span>
            <span className="text-xl font-bold px-4 py-2 bg-gray-800 rounded">{serverStatus}</span>
            <button
              onClick={checkServerHealth}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded font-semibold"
            >
              Refresh
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Users Section */}
          <div className="bg-gray-800 p-6 rounded-lg">
            <h2 className="text-2xl font-bold text-green-400 mb-4">👥 Users ({users.length})</h2>

            {/* Create User Form */}
            <form onSubmit={handleCreateUser} className="mb-6 p-4 bg-gray-700 rounded">
              <h3 className="font-bold mb-3 text-yellow-300">Create New User (POST)</h3>
              <input
                type="text"
                placeholder="Name"
                value={newUser.name}
                onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                className="w-full p-2 mb-2 bg-gray-600 text-white rounded"
              />
              <input
                type="email"
                placeholder="Email"
                value={newUser.email}
                onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                className="w-full p-2 mb-2 bg-gray-600 text-white rounded"
              />
              <input
                type="password"
                placeholder="Password"
                value={newUser.password}
                onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                className="w-full p-2 mb-2 bg-gray-600 text-white rounded"
              />
              <select
                value={newUser.role}
                onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                className="w-full p-2 mb-3 bg-gray-600 text-white rounded"
              >
                <option value="customer">Customer</option>
                <option value="provider">Provider</option>
              </select>
              <button
                type="submit"
                disabled={loading}
                className="w-full p-2 bg-green-600 hover:bg-green-700 rounded font-bold disabled:opacity-50"
              >
                {loading ? 'Creating...' : 'Create User'}
              </button>
            </form>

            {/* Users List */}
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {users.length === 0 ? (
                <p className="text-gray-400">No users yet</p>
              ) : (
                users.map((user) => (
                  <div key={user._id} className="p-3 bg-gray-700 rounded text-sm">
                    <p className="font-semibold">{user.name}</p>
                    <p className="text-gray-400">{user.email}</p>
                    <p className="text-blue-300">Role: {user.role}</p>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Services Section */}
          <div className="bg-gray-800 p-6 rounded-lg">
            <h2 className="text-2xl font-bold text-purple-400 mb-4">🛠️ Services ({services.length})</h2>

            {/* Create Service Form */}
            <form onSubmit={handleCreateService} className="mb-6 p-4 bg-gray-700 rounded">
              <h3 className="font-bold mb-3 text-yellow-300">Create New Service (POST)</h3>
              <input
                type="text"
                placeholder="Title"
                value={newService.title}
                onChange={(e) => setNewService({ ...newService, title: e.target.value })}
                className="w-full p-2 mb-2 bg-gray-600 text-white rounded text-sm"
              />
              <input
                type="text"
                placeholder="Description"
                value={newService.description}
                onChange={(e) => setNewService({ ...newService, description: e.target.value })}
                className="w-full p-2 mb-2 bg-gray-600 text-white rounded text-sm"
              />
              <input
                type="number"
                placeholder="Price"
                value={newService.price}
                onChange={(e) => setNewService({ ...newService, price: e.target.value })}
                className="w-full p-2 mb-2 bg-gray-600 text-white rounded text-sm"
              />
              <input
                type="text"
                placeholder="Category"
                value={newService.category}
                onChange={(e) => setNewService({ ...newService, category: e.target.value })}
                className="w-full p-2 mb-2 bg-gray-600 text-white rounded text-sm"
              />
              <select
                value={newService.provider}
                onChange={(e) => setNewService({ ...newService, provider: e.target.value })}
                className="w-full p-2 mb-3 bg-gray-600 text-white rounded text-sm"
              >
                <option value="">Select Provider</option>
                {users.filter(u => u.role === 'provider').map((user) => (
                  <option key={user._id} value={user._id}>{user.name}</option>
                ))}
              </select>
              <button
                type="submit"
                disabled={loading}
                className="w-full p-2 bg-purple-600 hover:bg-purple-700 rounded font-bold disabled:opacity-50"
              >
                {loading ? 'Creating...' : 'Create Service'}
              </button>
            </form>

            {/* Services List */}
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {services.length === 0 ? (
                <p className="text-gray-400">No services yet</p>
              ) : (
                services.map((service) => (
                  <div key={service._id} className="p-3 bg-gray-700 rounded text-sm">
                    <p className="font-semibold text-cyan-300">{service.title}</p>
                    <p className="text-gray-400">{service.description}</p>
                    <p className="text-green-400 font-bold">${service.price}</p>
                    <p className="text-blue-300">Category: {service.category}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
