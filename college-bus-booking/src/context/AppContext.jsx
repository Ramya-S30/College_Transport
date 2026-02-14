import { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const useApp = () => useContext(AppContext);

const TAMIL_NADU_DISTRICTS = [
  'Ariyalur', 'Chengalpattu', 'Chennai', 'Coimbatore', 'Cuddalore', 'Dharmapuri', 
  'Dindigul', 'Erode', 'Kallakurichi', 'Kanchipuram', 'Kanyakumari', 'Karur', 
  'Krishnagiri', 'Madurai', 'Mayiladuthurai', 'Nagapattinam', 'Namakkal', 'Nilgiris', 
  'Perambalur', 'Pudukkottai', 'Ramanathapuram', 'Ranipet', 'Salem', 'Sivaganga', 
  'Tenkasi', 'Thanjavur', 'Theni', 'Thoothukudi', 'Tiruchirappalli', 'Tirunelveli', 
  'Tirupathur', 'Tiruppur', 'Tiruvallur', 'Tiruvannamalai', 'Tiruvarur', 'Vellore', 
  'Viluppuram', 'Virudhunagar'
];

const FESTIVALS = ['Pongal', 'Diwali', 'Christmas', 'Ramzan', 'New Year', 'Semester Reopening'];

const INITIAL_BUSES = [
  { id: 1, busNumber: 'TN-01-AB-1234', district: 'Chennai', college: 'Anna University', festival: 'Pongal', date: '2024-01-15', pickupLocation: 'T Nagar', time: '07:00 AM', genderType: 'Boys', totalSeats: 40, availableSeats: 40, bookedSeats: [] },
  { id: 2, busNumber: 'TN-09-CD-5678', district: 'Coimbatore', college: 'PSG College', festival: 'Pongal', date: '2024-01-15', pickupLocation: 'Gandhipuram', time: '06:30 AM', genderType: 'Girls', totalSeats: 35, availableSeats: 35, bookedSeats: [] },
  { id: 3, busNumber: 'TN-37-EF-9012', district: 'Madurai', college: 'Thiagarajar College', festival: 'Diwali', date: '2024-11-01', pickupLocation: 'Periyar Bus Stand', time: '07:30 AM', genderType: 'Boys', totalSeats: 45, availableSeats: 45, bookedSeats: [] },
  { id: 4, busNumber: 'TN-56-GH-3456', district: 'Salem', college: 'Sona College', festival: 'Christmas', date: '2024-12-25', pickupLocation: 'Salem Junction', time: '08:00 AM', genderType: 'Girls', totalSeats: 40, availableSeats: 40, bookedSeats: [] },
  { id: 5, busNumber: 'TN-66-IJ-7890', district: 'Tiruchirappalli', college: 'NIT Trichy', festival: 'New Year', date: '2024-12-31', pickupLocation: 'Central Bus Stand', time: '06:00 AM', genderType: 'Boys', totalSeats: 50, availableSeats: 50, bookedSeats: [] },
  { id: 6, busNumber: 'TN-32-KL-2345', district: 'Tirunelveli', college: 'Manonmaniam Sundaranar University', festival: 'Semester Reopening', date: '2024-07-01', pickupLocation: 'Town Bus Stand', time: '07:00 AM', genderType: 'Girls', totalSeats: 38, availableSeats: 38, bookedSeats: [] },
  { id: 7, busNumber: 'TN-45-MN-6789', district: 'Erode', college: 'Kongu Engineering College', festival: 'Pongal', date: '2024-01-15', pickupLocation: 'Erode Bus Stand', time: '06:45 AM', genderType: 'Boys', totalSeats: 42, availableSeats: 42, bookedSeats: [] },
  { id: 8, busNumber: 'TN-23-OP-1122', district: 'Vellore', college: 'VIT University', festival: 'Diwali', date: '2024-11-01', pickupLocation: 'Vellore Fort', time: '07:15 AM', genderType: 'Girls', totalSeats: 40, availableSeats: 40, bookedSeats: [] },
  { id: 9, busNumber: 'TN-12-QR-3344', district: 'Thanjavur', college: 'SASTRA University', festival: 'Christmas', date: '2024-12-25', pickupLocation: 'New Bus Stand', time: '06:30 AM', genderType: 'Boys', totalSeats: 44, availableSeats: 44, bookedSeats: [] },
  { id: 10, busNumber: 'TN-78-ST-5566', district: 'Kanyakumari', college: 'Noorul Islam University', festival: 'Ramzan', date: '2024-04-10', pickupLocation: 'Nagercoil', time: '05:30 AM', genderType: 'Girls', totalSeats: 36, availableSeats: 36, bookedSeats: [] },
  { id: 11, busNumber: 'TN-29-UV-7788', district: 'Coimbatore', college: 'Amrita University', festival: 'Semester Reopening', date: '2024-07-01', pickupLocation: 'Ukkadam', time: '07:00 AM', genderType: 'Boys', totalSeats: 48, availableSeats: 48, bookedSeats: [] },
  { id: 12, busNumber: 'TN-50-WX-9900', district: 'Chennai', college: 'SRM University', festival: 'New Year', date: '2024-12-31', pickupLocation: 'Koyambedu', time: '06:00 AM', genderType: 'Girls', totalSeats: 40, availableSeats: 40, bookedSeats: [] },
  { id: 13, busNumber: 'TN-38-YZ-1357', district: 'Madurai', college: 'American College', festival: 'Pongal', date: '2024-01-15', pickupLocation: 'Mattuthavani', time: '07:30 AM', genderType: 'Boys', totalSeats: 40, availableSeats: 40, bookedSeats: [] },
  { id: 14, busNumber: 'TN-64-AB-2468', district: 'Tiruppur', college: 'Kumaraguru College', festival: 'Diwali', date: '2024-11-01', pickupLocation: 'Tiruppur Bus Stand', time: '06:45 AM', genderType: 'Girls', totalSeats: 38, availableSeats: 38, bookedSeats: [] },
  { id: 15, busNumber: 'TN-81-CD-3579', district: 'Dindigul', college: 'Gandhigram University', festival: 'Christmas', date: '2024-12-25', pickupLocation: 'Dindigul Bus Stand', time: '07:00 AM', genderType: 'Boys', totalSeats: 42, availableSeats: 42, bookedSeats: [] },
];

export const AppProvider = ({ children }) => {
  const [buses, setBuses] = useState(() => {
    const saved = localStorage.getItem('buses');
    return saved ? JSON.parse(saved) : INITIAL_BUSES;
  });

  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem('bookings');
    return saved ? JSON.parse(saved) : [];
  });

  const [feedbacks, setFeedbacks] = useState(() => {
    const saved = localStorage.getItem('feedbacks');
    return saved ? JSON.parse(saved) : [];
  });

  const [waitingList, setWaitingList] = useState(() => {
    const saved = localStorage.getItem('waitingList');
    return saved ? JSON.parse(saved) : [];
  });

  const [currentUser, setCurrentUser] = useState(null);
  const [userRole, setUserRole] = useState(null);

  useEffect(() => {
    localStorage.setItem('buses', JSON.stringify(buses));
  }, [buses]);

  useEffect(() => {
    localStorage.setItem('bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('feedbacks', JSON.stringify(feedbacks));
  }, [feedbacks]);

  useEffect(() => {
    localStorage.setItem('waitingList', JSON.stringify(waitingList));
  }, [waitingList]);

  const addBus = (bus) => {
    const newBus = { ...bus, id: Date.now(), bookedSeats: [], availableSeats: bus.totalSeats };
    setBuses([...buses, newBus]);
  };

  const updateBus = (id, updatedBus) => {
    setBuses(buses.map(bus => bus.id === id ? { ...bus, ...updatedBus } : bus));
  };

  const deleteBus = (id) => {
    setBuses(buses.filter(bus => bus.id !== id));
  };

  const bookSeats = (busId, seats, studentInfo) => {
    const bus = buses.find(b => b.id === busId);
    if (!bus) return { success: false, message: 'Bus not found' };

    if (bus.availableSeats < seats.length) {
      const waiting = { id: Date.now(), busId, studentInfo, seats: seats.length, date: new Date().toISOString() };
      setWaitingList([...waitingList, waiting]);
      return { success: false, message: 'Not enough seats. Added to waiting list.' };
    }

    const booking = {
      id: Date.now(),
      busId,
      studentInfo,
      seats,
      bookingDate: new Date().toISOString(),
      status: 'confirmed'
    };

    setBuses(buses.map(b => 
      b.id === busId 
        ? { ...b, availableSeats: b.availableSeats - seats.length, bookedSeats: [...b.bookedSeats, ...seats] }
        : b
    ));

    setBookings([...bookings, booking]);
    return { success: true, message: 'Booking confirmed!', bookingId: booking.id };
  };

  const addFeedback = (feedback) => {
    const newFeedback = { ...feedback, id: Date.now(), date: new Date().toISOString() };
    setFeedbacks([...feedbacks, newFeedback]);
  };

  const login = (email, password, role) => {
    if (role === 'admin' && email === 'admin@college.edu' && password === 'admin123') {
      setCurrentUser({ email, name: 'Admin' });
      setUserRole('admin');
      return true;
    }
    if (role === 'student') {
      setCurrentUser({ email, name: email.split('@')[0] });
      setUserRole('student');
      return true;
    }
    return false;
  };

  const logout = () => {
    setCurrentUser(null);
    setUserRole(null);
  };

  const value = {
    buses,
    bookings,
    feedbacks,
    waitingList,
    currentUser,
    userRole,
    districts: TAMIL_NADU_DISTRICTS,
    festivals: FESTIVALS,
    addBus,
    updateBus,
    deleteBus,
    bookSeats,
    addFeedback,
    login,
    logout,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
