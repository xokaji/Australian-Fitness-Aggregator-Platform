const mongoose = require('mongoose');

/**
 * One document per check-in attempt.
 *
 * Module 4 (QR Pass): a doc is created in "pending" status the instant the
 * QR is generated, with qrExpiresAt = now + 60s. The gym-side scanner calls
 * POST /api/checkin/validate which flips it to "validated" ONLY if it's
 * still before qrExpiresAt - see checkinController.validateCheckIn.
 *
 * Module 5 (One gym per day rule): `dateKey` is the check-in's calendar day
 * as "YYYY-MM-DD" in the gym's local time. Before creating a new pending
 * check-in we query for an existing validated check-in with the same user +
 * dateKey. Same gym -> allowed (re-entry). Different gym -> 409 rejected.
 * We deliberately do NOT use a unique index on (user, dateKey) alone,
 * because same-gym re-entry must still be allowed; the rule is enforced in
 * the controller, not the schema.
 */
const checkInSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    gym: { type: mongoose.Schema.Types.ObjectId, ref: 'Gym', required: true },
    dateKey: { type: String, required: true }, // "2026-07-15"
    qrToken: { type: String, required: true, unique: true },
    qrExpiresAt: { type: Date, required: true },
    status: {
      type: String,
      enum: ['pending', 'validated', 'expired', 'rejected'],
      default: 'pending',
    },
    validatedAt: Date,
  },
  { timestamps: true }
);

checkInSchema.index({ user: 1, dateKey: 1 });

module.exports = mongoose.model('CheckIn', checkInSchema);
