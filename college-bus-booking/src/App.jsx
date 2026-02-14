import { useState } from 'react';
import { AppProvider } from './context/AppContext';
import Toast from './components/Toast';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import BookingPage from './pages/BookingPage';
import SeatSelectionPage from './pages/SeatSelectionPage';
import FeedbackPage from './pages/FeedbackPage';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  const [currentPage, setCurrentPage] = useState('login');
  const [selectedBus, setSelectedBus] = useState(null);
  const [bookingData, setBookingData] = useState(null);

  const navigate = (page, data = null) => {
    setCurrentPage(page);
    if (page === 'seats') setSelectedBus(data);
    if (page === 'feedback') setBookingData(data);
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage onNavigate={navigate} />;
      case 'login':
        return <LoginPage onNavigate={navigate} />;
      case 'booking':
        return <BookingPage onNavigate={navigate} />;
      case 'seats':
        return <SeatSelectionPage bus={selectedBus} onNavigate={navigate} />;
      case 'feedback':
        return <FeedbackPage bookingData={bookingData} onNavigate={navigate} />;
      case 'admin':
        return <AdminDashboard onNavigate={navigate} />;
      default:
        return <LoginPage onNavigate={navigate} />;
    }
  };

  const showNavbarFooter = currentPage !== 'admin' && currentPage !== 'login';

  return (
    <AppProvider>
      <div className="min-h-screen">
        <Toast />
        {showNavbarFooter && <Navbar />}
        <main className={showNavbarFooter ? 'pt-16' : ''}>
          {renderPage()}
        </main>
        {showNavbarFooter && <Footer />}
      </div>
    </AppProvider>
  );
}

export default App;
