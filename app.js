const { useState, useEffect } = React;

// Toast Notification Component
const Toast = ({ message, type, onClose }) => {
    useEffect(() => {
        const timer = setTimeout(onClose, 3000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className={`fixed top-4 right-4 z-50 toast px-6 py-4 rounded-lg shadow-2xl ${
            type === 'success' ? 'bg-green-500' : 'bg-red-500'
        } text-white`}>
            <div className="flex items-center gap-3">
                <i className={`fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}`}></i>
                <span>{message}</span>
            </div>
        </div>
    );
};

// Navbar Component
const Navbar = ({ currentPage, setCurrentPage }) => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed w-full z-40 transition-all duration-300 ${
            scrolled ? 'bg-white shadow-lg' : 'bg-transparent'
        }`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center gap-3 cursor-pointer" onClick={() => setCurrentPage('landing')}>
                        <i className={`fas fa-graduation-cap text-2xl ${scrolled ? 'text-indigo-600' : 'text-white'}`}></i>
                        <span className={`text-xl font-bold ${scrolled ? 'text-gray-800' : 'text-white'}`}>
                            College Transport
                        </span>
                    </div>
                    <div className="flex gap-4">
                        <button onClick={() => setCurrentPage('login')}
                            className={`px-4 py-2 rounded-lg font-medium transition ${
                                scrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-white hover:bg-white/20'
                            }`}>
                            <i className="fas fa-user mr-2"></i>Login
                        </button>
                        <button onClick={() => setCurrentPage('admin')}
                            className="px-4 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition">
                            <i className="fas fa-user-shield mr-2"></i>Admin
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

// Landing Page Component
const LandingPage = ({ setCurrentPage }) => {
    return (
        <div className="min-h-screen">
            <div className="hero-bg min-h-screen flex items-center justify-center relative">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="relative z-10 text-center px-4 animate-slide-up">
                    <div className="mb-8">
                        <i className="fas fa-bus text-white text-7xl mb-6 pulse-animation"></i>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
                        College Bus Booking System
                    </h1>
                    <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-2xl mx-auto">
                        Safe & Secure Travel for Students - Book Your Journey with Confidence
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button onClick={() => setCurrentPage('booking')}
                            className="px-8 py-4 bg-white text-indigo-600 rounded-full font-bold text-lg hover:bg-gray-100 transform hover:scale-105 transition shadow-2xl">
                            <i className="fas fa-ticket-alt mr-2"></i>Book Bus Now
                        </button>
                        <button onClick={() => setCurrentPage('admin')}
                            className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-full font-bold text-lg hover:bg-white hover:text-indigo-600 transform hover:scale-105 transition">
                            <i className="fas fa-user-shield mr-2"></i>Admin Login
                        </button>
                    </div>
                </div>
            </div>

            <div className="py-20 bg-gradient-to-br from-indigo-50 to-purple-50">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-16 gradient-text">Why Choose Us?</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { icon: 'fa-shield-alt', title: 'Safe & Secure', desc: 'GPS tracked buses with verified drivers', color: 'bg-blue-500' },
                            { icon: 'fa-clock', title: 'On-Time Service', desc: 'Punctual pickups and drops guaranteed', color: 'bg-green-500' },
                            { icon: 'fa-mobile-alt', title: 'Easy Booking', desc: 'Book your seat in just a few clicks', color: 'bg-purple-500' },
                            { icon: 'fa-route', title: 'Multiple Routes', desc: 'Coverage across all districts', color: 'bg-pink-500' },
                            { icon: 'fa-headset', title: '24/7 Support', desc: 'Round the clock customer assistance', color: 'bg-orange-500' },
                            { icon: 'fa-money-bill-wave', title: 'Affordable Rates', desc: 'Student-friendly pricing', color: 'bg-teal-500' }
                        ].map((feature, idx) => (
                            <div key={idx} className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transform hover:-translate-y-2 transition duration-300">
                                <div className={`${feature.color} w-16 h-16 rounded-full flex items-center justify-center mb-4`}>
                                    <i className={`fas ${feature.icon} text-white text-2xl`}></i>
                                </div>
                                <h3 className="text-xl font-bold mb-2 text-gray-800">{feature.title}</h3>
                                <p className="text-gray-600">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <footer className="bg-gray-900 text-white py-12">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <i className="fas fa-graduation-cap text-3xl text-indigo-400"></i>
                        <span className="text-2xl font-bold">College Transport System</span>
                    </div>
                    <p className="text-gray-400 mb-4">Safe, Reliable & Student-Friendly Transportation</p>
                    <div className="flex justify-center gap-6 mb-4">
                        <i className="fab fa-facebook text-2xl hover:text-indigo-400 cursor-pointer transition"></i>
                        <i className="fab fa-twitter text-2xl hover:text-blue-400 cursor-pointer transition"></i>
                        <i className="fab fa-instagram text-2xl hover:text-pink-400 cursor-pointer transition"></i>
                    </div>
                    <p className="text-gray-500 text-sm">© 2024 College Transport. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

// Login & Registration Component
const LoginPage = ({ setCurrentPage, setIsLoggedIn }) => {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({ email: '', password: '', name: '', rollNo: '' });
    const [toast, setToast] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        setToast({ message: isLogin ? 'Login Successful!' : 'Registration Successful!', type: 'success' });
        setTimeout(() => {
            setIsLoggedIn(true);
            setCurrentPage('booking');
        }, 1000);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
            {toast && <Toast {...toast} onClose={() => setToast(null)} />}
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden max-w-4xl w-full grid md:grid-cols-2">
                <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-12 text-white flex flex-col justify-center">
                    <i className="fas fa-graduation-cap text-6xl mb-6"></i>
                    <h2 className="text-4xl font-bold mb-4">Welcome Back!</h2>
                    <p className="text-indigo-100 mb-6">Access your college transport booking portal</p>
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <i className="fas fa-check-circle"></i>
                            <span>Book buses instantly</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <i className="fas fa-check-circle"></i>
                            <span>Track your bookings</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <i className="fas fa-check-circle"></i>
                            <span>Safe & secure travel</span>
                        </div>
                    </div>
                </div>

                <div className="p-12">
                    <div className="flex gap-4 mb-8">
                        <button onClick={() => setIsLogin(true)}
                            className={`flex-1 py-3 rounded-lg font-semibold transition ${
                                isLogin ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600'
                            }`}>
                            Login
                        </button>
                        <button onClick={() => setIsLogin(false)}
                            className={`flex-1 py-3 rounded-lg font-semibold transition ${
                                !isLogin ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600'
                            }`}>
                            Register
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {!isLogin && (
                            <>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                                    <input type="text" required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                        placeholder="Enter your name" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Roll Number</label>
                                    <input type="text" required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                        placeholder="Enter roll number" />
                                </div>
                            </>
                        )}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                            <input type="email" required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                placeholder="student@college.edu" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                            <input type="password" required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                placeholder="Enter password" />
                        </div>
                        <button type="submit"
                            className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transition transform hover:scale-105">
                            {isLogin ? 'Login' : 'Register'}
                        </button>
                    </form>

                    <button onClick={() => setCurrentPage('landing')}
                        className="mt-6 text-indigo-600 hover:text-indigo-800 font-medium">
                        <i className="fas fa-arrow-left mr-2"></i>Back to Home
                    </button>
                </div>
            </div>
        </div>
    );
};

// Bus Booking Component
const BookingPage = ({ setCurrentPage }) => {
    const [filters, setFilters] = useState({ district: '', college: '', date: '', pickup: '', time: '' });
    const [buses, setBuses] = useState([]);

    const districts = ['Chennai', 'Coimbatore', 'Madurai', 'Trichy', 'Salem', 'Vellore'];
    const colleges = {
        'Chennai': ['Anna University', 'IIT Madras', 'Loyola College'],
        'Coimbatore': ['PSG College', 'Amrita University', 'CIT'],
        'Madurai': ['Thiagarajar College', 'American College'],
        'Trichy': ['NIT Trichy', 'BHEL Trichy'],
        'Salem': ['Periyar University', 'Sona College'],
        'Vellore': ['VIT University', 'CMC Vellore']
    };

    const dummyBuses = [
        { id: 1, name: 'Express A1', route: 'Chennai - Coimbatore', seats: 15, total: 40, time: '07:00 AM', price: 250 },
        { id: 2, name: 'Deluxe B2', route: 'Madurai - Salem', seats: 8, total: 50, time: '08:30 AM', price: 300 },
        { id: 3, name: 'Super C3', route: 'Trichy - Chennai', seats: 0, total: 45, time: '09:00 AM', price: 280 },
        { id: 4, name: 'Premium D4', route: 'Vellore - Madurai', seats: 20, total: 40, time: '10:00 AM', price: 320 }
    ];

    const handleSearch = () => {
        setBuses(dummyBuses);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 pt-20 pb-12">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-12">
                    <h1 className="text-5xl font-bold gradient-text mb-4">Search & Book Your Bus</h1>
                    <p className="text-gray-600 text-lg">Find the perfect ride for your journey</p>
                </div>

                <div className="bg-white rounded-3xl shadow-2xl p-8 mb-12">
                    <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">
                        <select onChange={(e) => setFilters({...filters, district: e.target.value})}
                            className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200">
                            <option value="">Select District</option>
                            {districts.map(d => <option key={d} value={d}>{d}</option>)}
                        </select>

                        <select onChange={(e) => setFilters({...filters, college: e.target.value})}
                            disabled={!filters.district}
                            className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 disabled:bg-gray-100">
                            <option value="">Select College</option>
                            {filters.district && colleges[filters.district]?.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>

                        <input type="date" onChange={(e) => setFilters({...filters, date: e.target.value})}
                            className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200" />

                        <input type="text" placeholder="Pickup Location"
                            onChange={(e) => setFilters({...filters, pickup: e.target.value})}
                            className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200" />

                        <select onChange={(e) => setFilters({...filters, time: e.target.value})}
                            className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200">
                            <option value="">Select Time</option>
                            <option>07:00 AM</option>
                            <option>08:30 AM</option>
                            <option>10:00 AM</option>
                        </select>
                    </div>

                    <button onClick={handleSearch}
                        className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold text-lg hover:from-indigo-700 hover:to-purple-700 transform hover:scale-105 transition shadow-lg">
                        <i className="fas fa-search mr-2"></i>Search Buses
                    </button>
                </div>

                {buses.length === 0 ? (
                    <div className="text-center py-20">
                        <i className="fas fa-bus text-gray-300 text-8xl mb-6"></i>
                        <h3 className="text-2xl font-semibold text-gray-400 mb-2">No buses found</h3>
                        <p className="text-gray-500">Try searching with different filters</p>
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 gap-6">
                        {buses.map(bus => (
                            <div key={bus.id} className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transform hover:-translate-y-2 transition duration-300">
                                <div className="bg-gradient-to-r from-indigo-500 to-purple-500 p-6 text-white">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <h3 className="text-2xl font-bold mb-2">{bus.name}</h3>
                                            <p className="text-indigo-100"><i className="fas fa-route mr-2"></i>{bus.route}</p>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-3xl font-bold">₹{bus.price}</div>
                                            <div className="text-sm text-indigo-100">per seat</div>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-6">
                                    <div className="grid grid-cols-2 gap-4 mb-6">
                                        <div className="flex items-center gap-3">
                                            <i className="fas fa-clock text-indigo-600 text-xl"></i>
                                            <div>
                                                <div className="text-sm text-gray-500">Departure</div>
                                                <div className="font-semibold">{bus.time}</div>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <i className="fas fa-chair text-purple-600 text-xl"></i>
                                            <div>
                                                <div className="text-sm text-gray-500">Available</div>
                                                <div className={`font-semibold ${bus.seats === 0 ? 'text-red-500' : 'text-green-500'}`}>
                                                    {bus.seats}/{bus.total} seats
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <button onClick={() => setCurrentPage('seats')}
                                        disabled={bus.seats === 0}
                                        className={`w-full py-3 rounded-xl font-bold transition ${
                                            bus.seats === 0 
                                            ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                                            : 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700 transform hover:scale-105'
                                        }`}>
                                        {bus.seats === 0 ? 'Bus Full' : 'Select Seats'}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

// Seat Selection Component
const SeatSelectionPage = ({ setCurrentPage }) => {
    const [selectedSeats, setSelectedSeats] = useState([]);
    const [toast, setToast] = useState(null);

    const seats = Array.from({ length: 40 }, (_, i) => ({
        id: i + 1,
        type: i % 2 === 0 ? 'male' : 'female',
        booked: [5, 8, 12, 15, 20, 25, 30].includes(i + 1)
    }));

    const toggleSeat = (seatId, booked) => {
        if (booked) return;
        setSelectedSeats(prev => 
            prev.includes(seatId) ? prev.filter(id => id !== seatId) : [...prev, seatId]
        );
    };

    const handleBooking = () => {
        if (selectedSeats.length === 0) {
            setToast({ message: 'Please select at least one seat', type: 'error' });
            return;
        }
        setToast({ message: `Successfully booked ${selectedSeats.length} seat(s)!`, type: 'success' });
        setTimeout(() => setCurrentPage('feedback'), 2000);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 pt-20 pb-12">
            {toast && <Toast {...toast} onClose={() => setToast(null)} />}
            <div className="max-w-5xl mx-auto px-4">
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold gradient-text mb-4">Select Your Seats</h1>
                    <p className="text-gray-600">Choose your preferred seats for the journey</p>
                </div>

                <div className="bg-white rounded-3xl shadow-2xl p-8 mb-8">
                    <div className="flex justify-center gap-8 mb-8 flex-wrap">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-gray-200 rounded-lg"></div>
                            <span className="text-sm">Available</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-blue-500 rounded-lg"></div>
                            <span className="text-sm">Male</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-pink-500 rounded-lg"></div>
                            <span className="text-sm">Female</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-red-500 rounded-lg"></div>
                            <span className="text-sm">Booked</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-green-500 rounded-lg"></div>
                            <span className="text-sm">Selected</span>
                        </div>
                    </div>

                    <div className="bg-gradient-to-r from-gray-700 to-gray-900 text-white py-3 rounded-t-2xl text-center mb-8">
                        <i className="fas fa-steering-wheel mr-2"></i>Driver
                    </div>

                    <div className="grid grid-cols-4 gap-4 max-w-md mx-auto">
                        {seats.map(seat => (
                            <div key={seat.id}
                                onClick={() => toggleSeat(seat.id, seat.booked)}
                                className={`seat h-16 rounded-lg flex items-center justify-center font-bold text-white cursor-pointer ${
                                    seat.booked ? 'bg-red-500 cursor-not-allowed' :
                                    selectedSeats.includes(seat.id) ? 'bg-green-500' :
                                    seat.type === 'male' ? 'bg-blue-400 hover:bg-blue-500' : 'bg-pink-400 hover:bg-pink-500'
                                }`}>
                                {seat.id}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white rounded-2xl shadow-xl p-6">
                    <div className="flex justify-between items-center mb-4">
                        <div>
                            <h3 className="text-xl font-bold text-gray-800">Selected Seats</h3>
                            <p className="text-gray-600">
                                {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'No seats selected'}
                            </p>
                        </div>
                        <div className="text-right">
                            <div className="text-3xl font-bold text-indigo-600">
                                ₹{selectedSeats.length * 250}
                            </div>
                            <div className="text-sm text-gray-500">{selectedSeats.length} seat(s)</div>
                        </div>
                    </div>

                    <div className="flex gap-4">
                        <button onClick={() => setCurrentPage('booking')}
                            className="flex-1 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-bold hover:bg-gray-50 transition">
                            <i className="fas fa-arrow-left mr-2"></i>Back
                        </button>
                        <button onClick={handleBooking}
                            className="flex-1 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold hover:from-indigo-700 hover:to-purple-700 transition">
                            Confirm Booking<i className="fas fa-arrow-right ml-2"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Feedback Component
const FeedbackPage = ({ setCurrentPage }) => {
    const [rating, setRating] = useState(0);
    const [toast, setToast] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        setToast({ message: 'Thank you for your feedback!', type: 'success' });
        setTimeout(() => setCurrentPage('landing'), 2000);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 pt-20 pb-12 flex items-center justify-center">
            {toast && <Toast {...toast} onClose={() => setToast(null)} />}
            <div className="max-w-2xl w-full mx-auto px-4">
                <div className="bg-white rounded-3xl shadow-2xl p-12">
                    <div className="text-center mb-8">
                        <i className="fas fa-star text-yellow-400 text-6xl mb-4"></i>
                        <h1 className="text-4xl font-bold gradient-text mb-4">Rate Your Experience</h1>
                        <p className="text-gray-600">Your feedback helps us improve our service</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="flex justify-center gap-4 mb-8">
                            {[1, 2, 3, 4, 5].map(star => (
                                <i key={star}
                                    onClick={() => setRating(star)}
                                    className={`fas fa-star text-5xl cursor-pointer transition transform hover:scale-125 ${
                                        star <= rating ? 'text-yellow-400' : 'text-gray-300'
                                    }`}></i>
                            ))}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Your Name</label>
                            <input type="text" required
                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200" />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Comments</label>
                            <textarea rows="4" required
                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                                placeholder="Share your experience..."></textarea>
                        </div>

                        <button type="submit"
                            className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold text-lg hover:from-indigo-700 hover:to-purple-700 transform hover:scale-105 transition">
                            Submit Feedback
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

// Admin Dashboard Component
const AdminDashboard = ({ setCurrentPage }) => {
    const [activeTab, setActiveTab] = useState('buses');

    const buses = [
        { id: 1, busNo: 'TN01AB1234', route: 'Chennai-Coimbatore', capacity: 40, occupied: 35 },
        { id: 2, busNo: 'TN09CD5678', route: 'Madurai-Salem', capacity: 50, occupied: 42 },
        { id: 3, busNo: 'TN37EF9012', route: 'Trichy-Chennai', capacity: 45, occupied: 45 }
    ];

    const bookings = [
        { id: 1, name: 'Raj Kumar', phone: '9876543210', from: 'Chennai', to: 'Coimbatore', ticket: 'TKT001' },
        { id: 2, name: 'Priya S', phone: '9876543211', from: 'Madurai', to: 'Salem', ticket: 'TKT002' }
    ];

    const feedbacks = [
        { id: 1, name: 'Arun', rating: 5, comment: 'Excellent service!' },
        { id: 2, name: 'Divya', rating: 4, comment: 'Good experience' }
    ];

    const downloadCSV = () => {
        const csv = 'Name,Phone,Source,Destination,Ticket\n' + 
            bookings.map(b => `${b.name},${b.phone},${b.from},${b.to},${b.ticket}`).join('\n');
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'bookings.csv';
        a.click();
    };

    return (
        <div className="min-h-screen bg-gray-100">
            <div className="flex">
                <div className="w-64 bg-gradient-to-b from-indigo-900 to-purple-900 text-white min-h-screen p-6">
                    <div className="mb-8">
                        <i className="fas fa-user-shield text-4xl mb-2"></i>
                        <h2 className="text-2xl font-bold">Admin Panel</h2>
                    </div>
                    <nav className="space-y-2">
                        {[
                            { id: 'buses', icon: 'fa-bus', label: 'Manage Buses' },
                            { id: 'bookings', icon: 'fa-ticket-alt', label: 'Bookings' },
                            { id: 'feedback', icon: 'fa-comments', label: 'Feedback' }
                        ].map(tab => (
                            <button key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`w-full text-left px-4 py-3 rounded-lg transition ${
                                    activeTab === tab.id ? 'bg-white text-indigo-900' : 'hover:bg-white/10'
                                }`}>
                                <i className={`fas ${tab.icon} mr-3`}></i>{tab.label}
                            </button>
                        ))}
                        <button onClick={() => setCurrentPage('landing')}
                            className="w-full text-left px-4 py-3 rounded-lg hover:bg-white/10 transition">
                            <i className="fas fa-sign-out-alt mr-3"></i>Logout
                        </button>
                    </nav>
                </div>

                <div className="flex-1 p-8">
                    {activeTab === 'buses' && (
                        <div>
                            <div className="flex justify-between items-center mb-6">
                                <h1 className="text-3xl font-bold text-gray-800">Manage Buses</h1>
                                <button className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
                                    <i className="fas fa-plus mr-2"></i>Add Bus
                                </button>
                            </div>
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {buses.map(bus => (
                                    <div key={bus.id} className={`bg-white rounded-2xl shadow-lg p-6 ${
                                        bus.occupied >= bus.capacity ? 'border-4 border-red-500' : ''
                                    }`}>
                                        <div className="flex justify-between items-start mb-4">
                                            <div>
                                                <h3 className="text-xl font-bold text-gray-800">{bus.busNo}</h3>
                                                <p className="text-gray-600">{bus.route}</p>
                                            </div>
                                            {bus.occupied >= bus.capacity && (
                                                <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                                                    FULL
                                                </span>
                                            )}
                                        </div>
                                        <div className="mb-4">
                                            <div className="flex justify-between text-sm mb-2">
                                                <span>Occupancy</span>
                                                <span className="font-bold">{bus.occupied}/{bus.capacity}</span>
                                            </div>
                                            <div className="w-full bg-gray-200 rounded-full h-3">
                                                <div className={`h-3 rounded-full ${
                                                    bus.occupied >= bus.capacity ? 'bg-red-500' : 'bg-green-500'
                                                }`} style={{ width: `${(bus.occupied/bus.capacity)*100}%` }}></div>
                                            </div>
                                        </div>
                                        <div className="flex gap-2">
                                            <button className="flex-1 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
                                                <i className="fas fa-edit"></i>
                                            </button>
                                            <button className="flex-1 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600">
                                                <i className="fas fa-trash"></i>
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'bookings' && (
                        <div>
                            <div className="flex justify-between items-center mb-6">
                                <h1 className="text-3xl font-bold text-gray-800">All Bookings</h1>
                                <button onClick={downloadCSV}
                                    className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700">
                                    <i className="fas fa-download mr-2"></i>Download CSV
                                </button>
                            </div>
                            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                                <table className="w-full">
                                    <thead className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
                                        <tr>
                                            <th className="px-6 py-4 text-left">Ticket</th>
                                            <th className="px-6 py-4 text-left">Name</th>
                                            <th className="px-6 py-4 text-left">Phone</th>
                                            <th className="px-6 py-4 text-left">From</th>
                                            <th className="px-6 py-4 text-left">To</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {bookings.map(booking => (
                                            <tr key={booking.id} className="border-b hover:bg-gray-50">
                                                <td className="px-6 py-4 font-bold text-indigo-600">{booking.ticket}</td>
                                                <td className="px-6 py-4">{booking.name}</td>
                                                <td className="px-6 py-4">{booking.phone}</td>
                                                <td className="px-6 py-4">{booking.from}</td>
                                                <td className="px-6 py-4">{booking.to}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {activeTab === 'feedback' && (
                        <div>
                            <h1 className="text-3xl font-bold text-gray-800 mb-6">Customer Feedback</h1>
                            <div className="space-y-4">
                                {feedbacks.map(feedback => (
                                    <div key={feedback.id} className="bg-white rounded-2xl shadow-lg p-6">
                                        <div className="flex justify-between items-start mb-3">
                                            <h3 className="text-xl font-bold text-gray-800">{feedback.name}</h3>
                                            <div className="flex gap-1">
                                                {[...Array(5)].map((_, i) => (
                                                    <i key={i} className={`fas fa-star ${
                                                        i < feedback.rating ? 'text-yellow-400' : 'text-gray-300'
                                                    }`}></i>
                                                ))}
                                            </div>
                                        </div>
                                        <p className="text-gray-600">{feedback.comment}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

// Main App Component
const App = () => {
    const [currentPage, setCurrentPage] = useState('landing');
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    return (
        <div>
            {currentPage !== 'admin' && currentPage !== 'login' && (
                <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
            )}
            
            {currentPage === 'landing' && <LandingPage setCurrentPage={setCurrentPage} />}
            {currentPage === 'login' && <LoginPage setCurrentPage={setCurrentPage} setIsLoggedIn={setIsLoggedIn} />}
            {currentPage === 'booking' && <BookingPage setCurrentPage={setCurrentPage} />}
            {currentPage === 'seats' && <SeatSelectionPage setCurrentPage={setCurrentPage} />}
            {currentPage === 'feedback' && <FeedbackPage setCurrentPage={setCurrentPage} />}
            {currentPage === 'admin' && <AdminDashboard setCurrentPage={setCurrentPage} />}
        </div>
    );
};

// Render App
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
