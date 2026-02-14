import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useToast } from '../components/Toast';

const AdminDashboard = ({ onNavigate }) => {
  const { buses, bookings, feedbacks, waitingList, addBus, updateBus, deleteBus, districts, festivals, logout } = useApp();
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState('overview');
  const [showAddBus, setShowAddBus] = useState(false);
  const [editingBus, setEditingBus] = useState(null);
  const [busForm, setBusForm] = useState({
    busNumber: '', district: '', college: '', festival: '', date: '', 
    pickupLocation: '', time: '', genderType: 'Boys', totalSeats: 40
  });

  const stats = [
    { label: 'Total Buses', value: buses.length, icon: '🚌', color: 'from-blue-500 to-cyan-500' },
    { label: 'Total Bookings', value: bookings.length, icon: '📋', color: 'from-purple-500 to-pink-500' },
    { label: 'Waiting List', value: waitingList.length, icon: '⏳', color: 'from-orange-500 to-red-500' },
    { label: 'Feedbacks', value: feedbacks.length, icon: '⭐', color: 'from-green-500 to-emerald-500' },
  ];

  const handleAddBus = (e) => {
    e.preventDefault();
    if (editingBus) {
      updateBus(editingBus.id, busForm);
      showToast('Bus updated successfully!', 'success');
      setEditingBus(null);
    } else {
      addBus(busForm);
      showToast('Bus added successfully!', 'success');
    }
    setBusForm({ busNumber: '', district: '', college: '', festival: '', date: '', pickupLocation: '', time: '', genderType: 'Boys', totalSeats: 40 });
    setShowAddBus(false);
  };

  const handleEdit = (bus) => {
    setEditingBus(bus);
    setBusForm(bus);
    setShowAddBus(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this bus?')) {
      deleteBus(id);
      showToast('Bus deleted successfully!', 'success');
    }
  };

  const exportToCSV = () => {
    const headers = ['Booking ID', 'Bus Number', 'Student Name', 'Student Email', 'Seats', 'Date'];
    const rows = bookings.map(b => {
      const bus = buses.find(bus => bus.id === b.busId);
      return [b.id, bus?.busNumber || 'N/A', b.studentInfo.name, b.studentInfo.email, b.seats.join(','), new Date(b.bookingDate).toLocaleDateString()];
    });
    
    const csv = [headers, ...rows].map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'bookings.csv';
    a.click();
    showToast('Bookings exported successfully!', 'success');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex">
      <div className="w-64 bg-gradient-to-b from-gray-900 to-gray-800 text-white flex flex-col">
        <div className="p-6">
          <h2 className="text-2xl font-bold">Admin Panel</h2>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          {[
            { id: 'overview', label: 'Overview', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
            { id: 'buses', label: 'Manage Buses', icon: 'M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4' },
            { id: 'bookings', label: 'Bookings', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' },
            { id: 'feedback', label: 'Feedback', icon: 'M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z' },
            { id: 'waiting', label: 'Waiting List', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === item.id ? 'bg-white/20 shadow-lg' : 'hover:bg-white/10'
              }`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
              </svg>
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4">
          <button
            onClick={() => { logout(); onNavigate('landing'); }}
            className="w-full flex items-center space-x-3 px-4 py-3 bg-red-500/20 hover:bg-red-500/30 rounded-xl transition-all"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold text-gray-900">
              {activeTab === 'overview' && 'Dashboard Overview'}
              {activeTab === 'buses' && 'Manage Buses'}
              {activeTab === 'bookings' && 'Bookings Management'}
              {activeTab === 'feedback' && 'Student Feedback'}
              {activeTab === 'waiting' && 'Waiting List'}
            </h1>
          </div>

          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                  <div key={index} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-xl flex items-center justify-center text-2xl`}>
                        {stat.icon}
                      </div>
                    </div>
                    <h3 className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</h3>
                    <p className="text-gray-600 text-sm">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-bold text-gray-900">Recent Bookings</h2>
                  <button onClick={exportToCSV} className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all">
                    Export CSV
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 text-gray-600 font-semibold">Student</th>
                        <th className="text-left py-3 px-4 text-gray-600 font-semibold">Bus</th>
                        <th className="text-left py-3 px-4 text-gray-600 font-semibold">Seats</th>
                        <th className="text-left py-3 px-4 text-gray-600 font-semibold">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bookings.slice(-10).reverse().map((booking) => {
                        const bus = buses.find(b => b.id === booking.busId);
                        return (
                          <tr key={booking.id} className="border-b hover:bg-gray-50">
                            <td className="py-4 px-4 font-medium">{booking.studentInfo.name}</td>
                            <td className="py-4 px-4">{bus?.busNumber || 'N/A'}</td>
                            <td className="py-4 px-4">{booking.seats.join(', ')}</td>
                            <td className="py-4 px-4">{new Date(booking.bookingDate).toLocaleDateString()}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'buses' && (
            <div className="space-y-6">
              <button
                onClick={() => { setShowAddBus(true); setEditingBus(null); setBusForm({ busNumber: '', district: '', college: '', festival: '', date: '', pickupLocation: '', time: '', genderType: 'Boys', totalSeats: 40 }); }}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-xl transition-all"
              >
                + Add New Bus
              </button>

              {showAddBus && (
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <h3 className="text-xl font-bold mb-4">{editingBus ? 'Edit Bus' : 'Add New Bus'}</h3>
                  <form onSubmit={handleAddBus} className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="Bus Number" className="px-4 py-2 border rounded-xl" value={busForm.busNumber} onChange={(e) => setBusForm({...busForm, busNumber: e.target.value})} required />
                    <select className="px-4 py-2 border rounded-xl" value={busForm.district} onChange={(e) => setBusForm({...busForm, district: e.target.value})} required>
                      <option value="">Select District</option>
                      {districts.map(d => <option key={d} value={d}>{d}</option>)}
                    </select>
                    <input type="text" placeholder="College Name" className="px-4 py-2 border rounded-xl" value={busForm.college} onChange={(e) => setBusForm({...busForm, college: e.target.value})} required />
                    <select className="px-4 py-2 border rounded-xl" value={busForm.festival} onChange={(e) => setBusForm({...busForm, festival: e.target.value})} required>
                      <option value="">Select Festival</option>
                      {festivals.map(f => <option key={f} value={f}>{f}</option>)}
                    </select>
                    <input type="date" className="px-4 py-2 border rounded-xl" value={busForm.date} onChange={(e) => setBusForm({...busForm, date: e.target.value})} required />
                    <input type="text" placeholder="Pickup Location" className="px-4 py-2 border rounded-xl" value={busForm.pickupLocation} onChange={(e) => setBusForm({...busForm, pickupLocation: e.target.value})} required />
                    <input type="time" className="px-4 py-2 border rounded-xl" value={busForm.time} onChange={(e) => setBusForm({...busForm, time: e.target.value})} required />
                    <select className="px-4 py-2 border rounded-xl" value={busForm.genderType} onChange={(e) => setBusForm({...busForm, genderType: e.target.value})}>
                      <option value="Boys">Boys</option>
                      <option value="Girls">Girls</option>
                    </select>
                    <input type="number" placeholder="Total Seats" className="px-4 py-2 border rounded-xl" value={busForm.totalSeats} onChange={(e) => setBusForm({...busForm, totalSeats: parseInt(e.target.value)})} required />
                    <div className="col-span-2 flex gap-2">
                      <button type="submit" className="flex-1 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700">{editingBus ? 'Update' : 'Add'} Bus</button>
                      <button type="button" onClick={() => { setShowAddBus(false); setEditingBus(null); }} className="px-6 py-2 bg-gray-200 rounded-xl hover:bg-gray-300">Cancel</button>
                    </div>
                  </form>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {buses.map((bus) => (
                  <div key={bus.id} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all">
                    <h3 className="text-xl font-bold mb-2">{bus.busNumber}</h3>
                    <p className="text-gray-600 mb-2">{bus.college}</p>
                    <p className="text-sm text-gray-500 mb-4">{bus.district} • {bus.festival}</p>
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-sm font-semibold">Seats: {bus.availableSeats}/{bus.totalSeats}</span>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${bus.genderType === 'Boys' ? 'bg-blue-100 text-blue-700' : 'bg-pink-100 text-pink-700'}`}>{bus.genderType}</span>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => handleEdit(bus)} className="flex-1 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100">Edit</button>
                      <button onClick={() => handleDelete(bus.id)} className="flex-1 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100">Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'bookings' && (
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">All Bookings ({bookings.length})</h2>
                <button onClick={exportToCSV} className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600">Export CSV</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4">ID</th>
                      <th className="text-left py-3 px-4">Student</th>
                      <th className="text-left py-3 px-4">Email</th>
                      <th className="text-left py-3 px-4">Bus</th>
                      <th className="text-left py-3 px-4">Seats</th>
                      <th className="text-left py-3 px-4">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map((booking) => {
                      const bus = buses.find(b => b.id === booking.busId);
                      return (
                        <tr key={booking.id} className="border-b hover:bg-gray-50">
                          <td className="py-4 px-4">{booking.id}</td>
                          <td className="py-4 px-4">{booking.studentInfo.name}</td>
                          <td className="py-4 px-4">{booking.studentInfo.email}</td>
                          <td className="py-4 px-4">{bus?.busNumber || 'N/A'}</td>
                          <td className="py-4 px-4">{booking.seats.join(', ')}</td>
                          <td className="py-4 px-4">{new Date(booking.bookingDate).toLocaleDateString()}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'feedback' && (
            <div className="space-y-6">
              {feedbacks.map((feedback) => (
                <div key={feedback.id} className="bg-white rounded-2xl shadow-lg p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-bold">{feedback.studentName}</h3>
                      <p className="text-sm text-gray-500">{feedback.studentEmail}</p>
                      <p className="text-sm text-gray-500">Bus: {feedback.busNumber}</p>
                    </div>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className={`w-5 h-5 ${i < feedback.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} viewBox="0 0 24 24">
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-700">{feedback.comment}</p>
                  <p className="text-xs text-gray-400 mt-2">{new Date(feedback.date).toLocaleDateString()}</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'waiting' && (
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-xl font-bold mb-4">Waiting List ({waitingList.length})</h2>
              <div className="space-y-4">
                {waitingList.map((item) => {
                  const bus = buses.find(b => b.id === item.busId);
                  return (
                    <div key={item.id} className="border-b pb-4">
                      <p className="font-semibold">{item.studentInfo.name}</p>
                      <p className="text-sm text-gray-600">Bus: {bus?.busNumber || 'N/A'}</p>
                      <p className="text-sm text-gray-600">Seats Requested: {item.seats}</p>
                      <p className="text-xs text-gray-400">{new Date(item.date).toLocaleDateString()}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
