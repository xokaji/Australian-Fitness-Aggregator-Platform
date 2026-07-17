const mongoose = require('mongoose');

const historyEntrySchema = new mongoose.Schema(
  {
    action: {
      type: String,
      enum: ['subscribed', 'upgraded', 'downgraded', 'cancelled', 'renewed'],
      required: true,
    },
    fromPlan: { type: mongoose.Schema.Types.ObjectId, ref: 'Plan' },
    toPlan: { type: mongoose.Schema.Types.ObjectId, ref: 'Plan' },
    date: { type: Date, default: Date.now },
  },
  { _id: false }
);

const membershipSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    plan: { type: mongoose.Schema.Types.ObjectId, ref: 'Plan', required: true },
    status: {
      type: String,
      enum: ['active', 'cancelled', 'expired', 'pending'],
      default: 'pending',
    },
    startDate: { type: Date, default: Date.now },
    endDate: { type: Date, required: true },
    autoRenew: { type: Boolean, default: true },
    history: [historyEntrySchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Membership', membershipSchema);
