import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useToast } from '../components/Toast';

const SeatSelectionPage = ({ bus, onNavigate }) => {
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [studentName, setStudentName] = useState('');
  const [studentEmail, setStudentEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const { bookSeats, currentUser } = useApp();
  const { showToast } = useToast();

  const generateSeats = () => {
    const seats = [];
    for (let i = 1; i <= bus.totalSeats; i++) {
      seats.push({
        number: i,
        isBooked: bus.bookedSeats.includes(i),
      });
    }
    return seats;
  };

  const seats = generateSeats();

  const handleSeatClick = (seat) => {
    if (seat.isBooked) return;

    if (selectedSeats.includes(seat.number)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seat.number));
    } else {
      setSelectedSeats([...selectedSeats, seat.number]);
    }
  };

  const handleBooking = () => {
    if (selectedSeats.length === 0) {
      showToast('Please select at least one seat', 'error');
      return;
    }

    if (!studentName || !studentEmail) {
      showToast('Please enter your details', 'error');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const result = bookSeats(bus.id, selectedSeats, {
        name: studentName,
        email: studentEmail,
        user: currentUser?.email || studentEmail
      });

      if (result.success) {
        showToast(result.message, 'success');
        setTimeout(() => {
          onNavigate('feedback', { bookingId: result.bookingId, busNumber: bus.busNumber });
        }, 1500);
      } else {
        showToast(result.message, 'error');
      }
      setLoading(false);
    }, 800);
  };

  const getSeatColor = (seat) => {
    if (seat.isBooked) return 'bg-gray-300 cursor-not-allowed';
    if (selectedSeats.includes(seat.number)) return 'bg-green-500 text-white scale-110 shadow-lg';
    return bus.genderType === 'Boys' ? 'bg-blue-100 hover:bg-blue-200 border-blue-300' : 'bg-pink-100 hover:bg-pink-200 border-pink-300';
  };

  const seatsPerRow = 4;
  const rows = Math.ceil(bus.totalSeats / seatsPerRow);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Select Your <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Seats</span>
          </h1>
          <p className="text-gray-600">{bus.busNumber} - {bus.college}</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl shadow-xl p-8 animate-slide-up">
              <div className="mb-8">
                <div className="bg-gradient-to-r from-gray-700 to-gray-900 rounded-2xl p-4 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <span className="text-white font-semibold">Driver</span>
                  </div>
                  <div className="text-white text-sm font-medium">Front</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 mb-6 justify-center">
                <div className="flex items-center space-x-2">
                  <div className={`w-8 h-8 ${bus.genderType === 'Boys' ? 'bg-blue-100 border-blue-300' : 'bg-pink-100 border-pink-300'} border-2 rounded-lg`}></div>
                  <span className="text-sm font-medium text-gray-700">Available</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-green-500 rounded-lg"></div>
                  <span className="text-sm font-medium text-gray-700">Selected</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-gray-300 rounded-lg"></div>
                  <span className="text-sm font-medium text-gray-700">Booked</span>
                </div>
              </div>

              <div className="space-y-4">
                {Array.from({ length: rows }).map((_, rowIndex) => (
                  <div key={rowIndex} className="flex justify-center gap-4">
                    <div className="flex gap-2">
                      {seats.slice(rowIndex * seatsPerRow, rowIndex * seatsPerRow + 2).map((seat) => (
                        <button
                          key={seat.number}
                          onClick={() => handleSeatClick(seat)}
                          disabled={seat.isBooked}
                          className={`w-14 h-14 rounded-lg border-2 font-semibold text-sm transition-all duration-200 ${getSeatColor(seat)}`}
                        >
                          {seat.number}
                        </button>
                      ))}
                    </div>
                    <div className="w-8"></div>
                    <div className="flex gap-2">
                      {seats.slice(rowIndex * seatsPerRow + 2, rowIndex * seatsPerRow + 4).map((seat) => (
                        <button
                          key={seat.number}
                          onClick={() => handleSeatClick(seat)}
                          disabled={seat.isBooked}
                          className={`w-14 h-14 rounded-lg border-2 font-semibold text-sm transition-all duration-200 ${getSeatColor(seat)}`}
                        >
                          {seat.number}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-3xl shadow-xl p-6 sticky top-8 animate-scale-in">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Booking Details</h3>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Your Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter your name"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="your@email.com"
                    value={studentEmail}
                    onChange={(e) => setStudentEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-3 mb-6 text-sm">
                <div className="flex justify-between pb-2 border-b">
                  <span className="text-gray-600">Bus</span>
                  <span className="font-semibold">{bus.busNumber}</span>
                </div>
                <div className="flex justify-between pb-2 border-b">
                  <span className="text-gray-600">Date</span>
                  <span className="font-semibold">{bus.date}</span>
                </div>
                <div className="flex justify-between pb-2 border-b">
                  <span className="text-gray-600">Time</span>
                  <span className="font-semibold">{bus.time}</span>
                </div>
                <div className="flex justify-between pb-2 border-b">
                  <span className="text-gray-600">Selected Seats</span>
                  <span className="font-semibold text-blue-600">
                    {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None'}
                  </span>
                </div>
              </div>

              <button
                onClick={handleBooking}
                disabled={selectedSeats.length === 0 || loading}
                className={`w-full py-4 rounded-xl font-semibold text-lg transition-all duration-300 ${
                  selectedSeats.length > 0 && !loading
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-2xl hover:scale-105'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                {loading ? 'Booking...' : selectedSeats.length > 0 ? `Book ${selectedSeats.length} Seat${selectedSeats.length > 1 ? 's' : ''}` : 'Select Seats'}
              </button>

              <button
                onClick={() => onNavigate('booking')}
                className="w-full mt-3 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all"
              >
                Back to Buses
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeatSelectionPage;
