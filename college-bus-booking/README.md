# 🚌 College Bus Booking System

A modern, professional, and production-ready college bus booking web application built with React, Vite, and Tailwind CSS.

## ✨ Features

### 🎨 Premium UI/UX
- **Multi-color gradient theme** with soft transitions
- **Glassmorphism cards** with backdrop blur effects
- **Smooth animations** and micro-interactions
- **Responsive design** for mobile, tablet, and desktop
- **Modern typography** using Poppins and Inter fonts
- **Professional color palette** with blue, purple, pink gradients

### 📱 Pages Included

1. **Landing Page**
   - Hero section with background image overlay
   - Feature cards with icons and animations
   - Statistics showcase
   - Call-to-action sections

2. **Login & Registration**
   - Beautiful glassmorphism card design
   - Form validation
   - Social login options (Google, Facebook)
   - Smooth transitions between login/signup

3. **Bus Search & Booking**
   - Advanced filters (District, College, Date, Pickup Location)
   - Bus cards with detailed information
   - Real-time seat availability
   - Amenities display
   - Empty state UI

4. **Seat Selection**
   - Visual seat layout (10 rows × 4 seats)
   - Gender-specific seating (Male: Blue, Female: Pink)
   - Color-coded seats (Available, Booked, Selected)
   - Real-time price calculation
   - Booking summary sidebar
   - Success modal with confirmation

5. **Feedback Page**
   - Interactive 5-star rating system
   - Feedback form with validation
   - Recent reviews display
   - Success confirmation modal

6. **Admin Dashboard**
   - Collapsible sidebar navigation
   - Statistics cards with trends
   - Bus management interface
   - Bookings table
   - Feedback management
   - Modern dashboard layout

### 🎯 Technical Features

- **Component-based architecture**
- **Reusable components** (Navbar, Footer)
- **State management** with React hooks
- **Dummy data** for demonstration
- **Clean folder structure**
- **Custom animations** and transitions
- **Tailwind CSS utilities**
- **Responsive grid layouts**

## 📁 Project Structure

```
college-bus-booking/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   ├── pages/
│   │   ├── LandingPage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── BookingPage.jsx
│   │   ├── SeatSelectionPage.jsx
│   │   ├── FeedbackPage.jsx
│   │   └── AdminDashboard.jsx
│   ├── data/
│   │   └── dummyData.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd college-bus-booking
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:5173
```

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` folder.

## 🎨 Color Palette

- **Primary Blue**: `#0ea5e9` to `#0284c7`
- **Secondary Purple**: `#d946ef` to `#c026d3`
- **Accent Pink**: `#f0abfc` to `#e879f9`
- **Success Green**: `#10b981` to `#059669`
- **Warning Orange**: `#f59e0b` to `#ea580c`

## 🔧 Customization

### Changing Colors
Edit `tailwind.config.js` to modify the color scheme:

```javascript
colors: {
  primary: { /* your colors */ },
  secondary: { /* your colors */ },
}
```

### Adding New Pages
1. Create a new component in `src/pages/`
2. Import it in `App.jsx`
3. Add routing logic in the `navigate` function

### Modifying Data
Edit `src/data/dummyData.js` to change:
- Bus information
- Districts and colleges
- Feedback data
- Seat layout

## 📦 Dependencies

- **React** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Utility-first CSS framework
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixing

## 🌟 Key Features Highlights

### Animations
- Fade in
- Slide up
- Scale in
- Float effect
- Smooth transitions

### Glassmorphism
- Backdrop blur effects
- Semi-transparent backgrounds
- Modern card designs

### Responsive Design
- Mobile-first approach
- Breakpoints for tablet and desktop
- Collapsible navigation

### User Experience
- Loading states
- Empty states
- Success modals
- Hover effects
- Interactive elements

## 📝 Future Enhancements

- [ ] Backend integration (Node.js/Express)
- [ ] Database connection (MongoDB/PostgreSQL)
- [ ] Payment gateway integration
- [ ] Real-time GPS tracking
- [ ] Push notifications
- [ ] Email/SMS confirmations
- [ ] User authentication (JWT)
- [ ] Booking history
- [ ] Route optimization
- [ ] Analytics dashboard

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Developer

Built with ❤️ for college students

---

**Note**: This is a frontend-only application with dummy data. For production use, integrate with a backend API and database.
