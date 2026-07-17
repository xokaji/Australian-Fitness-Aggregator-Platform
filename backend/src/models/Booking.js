const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    class: { type: mongoose.Schema.Types.ObjectId, ref: 'Class', required: true },
    gym: { type: mongoose.Schema.Types.ObjectId, ref: 'Gym', required: true },
    status: {
      type: String,
      enum: ['booked', 'cancelled', 'attended', 'no_show'],
      default: 'booked',
    },
    bookedAt: { type: Date, default: Date.now },
    cancelledAt: Date,
  },
  { timestamps: true }
);

// A user can only hold one active booking per class - prevents duplicate
// booking, complements the atomic capacity check done in the controller.
bookingSchema.index(
  { user: 1, class: 1 },
  { unique: true, partialFilterExpression: { status: 'booked' } }
);

module.exports = mongoose.model('Booking', bookingSchema);
