export const districts = [
  'Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Thane', 'Aurangabad'
];

export const colleges = [
  { id: 1, name: 'St. Xavier\'s College', district: 'Mumbai' },
  { id: 2, name: 'Fergusson College', district: 'Pune' },
  { id: 3, name: 'VNIT', district: 'Nagpur' },
  { id: 4, name: 'MIT College', district: 'Pune' },
  { id: 5, name: 'KJ Somaiya', district: 'Mumbai' },
  { id: 6, name: 'COEP', district: 'Pune' },
];

export const buses = [
  {
    id: 1,
    busNumber: 'MH-12-AB-1234',
    route: 'Andheri - St. Xavier\'s College',
    district: 'Mumbai',
    college: 'St. Xavier\'s College',
    departureTime: '07:30 AM',
    arrivalTime: '08:45 AM',
    totalSeats: 40,
    availableSeats: 12,
    fare: 50,
    pickupPoints: ['Andheri Station', 'Vile Parle', 'Santacruz', 'Bandra'],
    amenities: ['AC', 'WiFi', 'GPS Tracking'],
  },
  {
    id: 2,
    busNumber: 'MH-14-CD-5678',
    route: 'Kothrud - Fergusson College',
    district: 'Pune',
    college: 'Fergusson College',
    departureTime: '08:00 AM',
    arrivalTime: '08:30 AM',
    totalSeats: 35,
    availableSeats: 8,
    fare: 30,
    pickupPoints: ['Kothrud Depot', 'Karve Road', 'Deccan'],
    amenities: ['AC', 'First Aid'],
  },
  {
    id: 3,
    busNumber: 'MH-31-EF-9012',
    route: 'Sitabuldi - VNIT',
    district: 'Nagpur',
    college: 'VNIT',
    departureTime: '07:45 AM',
    arrivalTime: '08:15 AM',
    totalSeats: 40,
    availableSeats: 0,
    fare: 25,
    pickupPoints: ['Sitabuldi', 'Dharampeth', 'Seminary Hills'],
    amenities: ['Non-AC', 'GPS Tracking'],
  },
  {
    id: 4,
    busNumber: 'MH-14-GH-3456',
    route: 'Hinjewadi - MIT College',
    district: 'Pune',
    college: 'MIT College',
    departureTime: '07:00 AM',
    arrivalTime: '08:00 AM',
    totalSeats: 45,
    availableSeats: 20,
    fare: 40,
    pickupPoints: ['Hinjewadi Phase 1', 'Wakad', 'Aundh'],
    amenities: ['AC', 'WiFi', 'CCTV'],
  },
  {
    id: 5,
    busNumber: 'MH-12-IJ-7890',
    route: 'Ghatkopar - KJ Somaiya',
    district: 'Mumbai',
    college: 'KJ Somaiya',
    departureTime: '07:15 AM',
    arrivalTime: '08:00 AM',
    totalSeats: 40,
    availableSeats: 15,
    fare: 45,
    pickupPoints: ['Ghatkopar Station', 'Vikhroli', 'Kanjurmarg'],
    amenities: ['AC', 'GPS Tracking', 'Female Security'],
  },
];

export const feedbacks = [
  {
    id: 1,
    studentName: 'Priya Sharma',
    college: 'St. Xavier\'s College',
    rating: 5,
    comment: 'Excellent service! The bus is always on time and the driver is very professional.',
    date: '2024-01-15',
  },
  {
    id: 2,
    studentName: 'Rahul Desai',
    college: 'Fergusson College',
    rating: 4,
    comment: 'Good experience overall. Would appreciate more pickup points.',
    date: '2024-01-14',
  },
];

export const seatLayout = {
  rows: 10,
  seatsPerRow: 4,
  driverSeat: 0,
};
