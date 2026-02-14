let currentUser = null;
let currentUserType = 'student';
let bookings = JSON.parse(localStorage.getItem('bookings')) || [];

// Demo credentials
const users = {
    student: { id: 'student@college.edu', password: 'student123' },
    admin: { id: 'admin@college.edu', password: 'admin123' }
};

function switchTab(type) {
    currentUserType = type;
    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach(tab => tab.classList.remove('active'));
    event.target.closest('.tab-btn').classList.add('active');
    
    const placeholder = type === 'student' ? 'College Email / Roll Number' : 'Admin Email / Faculty ID';
    document.getElementById('loginId').placeholder = placeholder;
}

document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const loginId = document.getElementById('loginId').value;
    const password = document.getElementById('password').value;
    
    if (loginId === users[currentUserType].id && password === users[currentUserType].password) {
        currentUser = { id: loginId, type: currentUserType };
        showDashboard();
    } else {
        alert('Invalid credentials! Try:\n' + 
              'Student: student@college.edu / student123\n' +
              'Admin: admin@college.edu / admin123');
    }
});

function showDashboard() {
    document.querySelector('.login-container').style.display = 'none';
    
    const dashboard = document.createElement('div');
    dashboard.className = 'dashboard active';
    dashboard.innerHTML = `
        <div class="navbar">
            <h2><i class="fas fa-bus"></i> College Transport System</h2>
            <div class="user-info">
                <span><i class="fas fa-user"></i> ${currentUser.type === 'student' ? 'Student' : 'Admin'}</span>
                <button class="logout-btn" onclick="logout()"><i class="fas fa-sign-out-alt"></i> Logout</button>
            </div>
        </div>
        
        <div class="dashboard-content">
            ${currentUser.type === 'student' ? getStudentDashboard() : getAdminDashboard()}
        </div>
    `;
    
    document.body.appendChild(dashboard);
}

function getStudentDashboard() {
    return `
        <div class="booking-section">
            <h3><i class="fas fa-ticket-alt"></i> Book Transport</h3>
            <form id="bookingForm">
                <div class="form-row">
                    <div class="form-group">
                        <label>Route</label>
                        <select id="route" required>
                            <option value="">Select Route</option>
                            <option value="Route 1 - City Center">Route 1 - City Center</option>
                            <option value="Route 2 - North Campus">Route 2 - North Campus</option>
                            <option value="Route 3 - South Campus">Route 3 - South Campus</option>
                            <option value="Route 4 - East Zone">Route 4 - East Zone</option>
                        </select>
                    </div>
                    
                    <div class="form-group">
                        <label>Date</label>
                        <input type="date" id="date" required>
                    </div>
                    
                    <div class="form-group">
                        <label>Time</label>
                        <select id="time" required>
                            <option value="">Select Time</option>
                            <option value="07:00 AM">07:00 AM</option>
                            <option value="08:00 AM">08:00 AM</option>
                            <option value="09:00 AM">09:00 AM</option>
                            <option value="02:00 PM">02:00 PM</option>
                            <option value="04:00 PM">04:00 PM</option>
                            <option value="06:00 PM">06:00 PM</option>
                        </select>
                    </div>
                </div>
                
                <button type="submit" class="book-btn">
                    <i class="fas fa-check-circle"></i> Book Now
                </button>
            </form>
        </div>
        
        <div class="bookings-list">
            <h3><i class="fas fa-list"></i> My Bookings</h3>
            <div id="bookingsList"></div>
        </div>
    `;
}

function getAdminDashboard() {
    return `
        <div class="bookings-list">
            <h3><i class="fas fa-clipboard-list"></i> All Bookings</h3>
            <div id="bookingsList"></div>
        </div>
    `;
}

document.addEventListener('submit', function(e) {
    if (e.target.id === 'bookingForm') {
        e.preventDefault();
        
        const booking = {
            id: Date.now(),
            userId: currentUser.id,
            route: document.getElementById('route').value,
            date: document.getElementById('date').value,
            time: document.getElementById('time').value,
            status: 'confirmed',
            bookedAt: new Date().toLocaleString()
        };
        
        bookings.push(booking);
        localStorage.setItem('bookings', JSON.stringify(bookings));
        
        alert('Booking confirmed successfully!');
        e.target.reset();
        displayBookings();
    }
});

function displayBookings() {
    const bookingsList = document.getElementById('bookingsList');
    if (!bookingsList) return;
    
    const userBookings = currentUser.type === 'student' 
        ? bookings.filter(b => b.userId === currentUser.id)
        : bookings;
    
    if (userBookings.length === 0) {
        bookingsList.innerHTML = '<p style="color: #999; text-align: center;">No bookings found</p>';
        return;
    }
    
    bookingsList.innerHTML = userBookings.map(booking => `
        <div class="booking-card">
            <h4><i class="fas fa-bus"></i> ${booking.route}</h4>
            <div class="booking-details">
                <div><i class="fas fa-calendar"></i> ${booking.date}</div>
                <div><i class="fas fa-clock"></i> ${booking.time}</div>
                <div><i class="fas fa-user"></i> ${booking.userId}</div>
                <div><span class="status ${booking.status}">${booking.status.toUpperCase()}</span></div>
            </div>
            ${currentUser.type === 'student' ? `
                <button class="cancel-btn" onclick="cancelBooking(${booking.id})">
                    <i class="fas fa-times"></i> Cancel Booking
                </button>
            ` : ''}
        </div>
    `).join('');
}

function cancelBooking(id) {
    if (confirm('Are you sure you want to cancel this booking?')) {
        bookings = bookings.filter(b => b.id !== id);
        localStorage.setItem('bookings', JSON.stringify(bookings));
        displayBookings();
        alert('Booking cancelled successfully!');
    }
}

function logout() {
    currentUser = null;
    document.querySelector('.dashboard').remove();
    document.querySelector('.login-container').style.display = 'flex';
    document.getElementById('loginForm').reset();
}

// Display bookings when dashboard loads
setTimeout(() => {
    if (document.getElementById('bookingsList')) {
        displayBookings();
    }
}, 100);

// Set minimum date to today
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        const dateInput = document.getElementById('date');
        if (dateInput) {
            const today = new Date().toISOString().split('T')[0];
            dateInput.min = today;
        }
    }, 500);
});
