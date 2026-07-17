const mongoose = require('mongoose');

/**
 * A concrete, bookable class occurrence (as opposed to Gym.timetable, which
 * is just the recurring weekly schedule shown on the gym detail page).
 * Booking system (Module 8) reserves seats on these documents so we can
 * enforce capacity with an atomic update - see bookingController.
 */
const classSchema = new mongoose.Schema(
  {
    gym: { type: mongoose.Schema.Types.ObjectId, ref: 'Gym', required: true },
    name: { type: String, required: true },
    instructor: String,
    date: { type: Date, required: true }, // specific date/time of this session
    durationMinutes: { type: Number, default: 60 },
    capacity: { type: Number, required: true },
    bookedCount: { type: Number, default: 0 }, // kept in sync via $inc, never trust client
    status: {
      type: String,
      enum: ['scheduled', 'cancelled', 'completed'],
      default: 'scheduled',
    },
  },
  { timestamps: true }
);

classSchema.index({ gym: 1, date: 1 });

module.exports = mongoose.model('Class', classSchema);
