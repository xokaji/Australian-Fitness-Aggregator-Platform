const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const authRoutes = require('./routes/authRoutes');
// Future module routes get mounted the same way, one line each:
// const gymRoutes = require('./routes/gymRoutes');           // Module 2 & 3
// const checkinRoutes = require('./routes/checkinRoutes');   // Module 4 & 5
// const membershipRoutes = require('./routes/membershipRoutes'); // Module 6
// const dashboardRoutes = require('./routes/dashboardRoutes');   // Module 7
// const bookingRoutes = require('./routes/bookingRoutes');   // Module 8
// const ownerRoutes = require('./routes/ownerRoutes');       // Module 9
// const adminRoutes = require('./routes/adminRoutes');       // Module 10

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
}

app.get('/api/health', (req, res) => {
  res.status(200).json({ success: true, message: 'API is running' });
});

app.use('/api/auth', authRoutes);
// app.use('/api/gyms', gymRoutes);
// app.use('/api/checkin', checkinRoutes);
// app.use('/api/memberships', membershipRoutes);
// app.use('/api/dashboard', dashboardRoutes);
// app.use('/api/bookings', bookingRoutes);
// app.use('/api/owner', ownerRoutes);
// app.use('/api/admin', adminRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
