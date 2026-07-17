const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    membership: { type: mongoose.Schema.Types.ObjectId, ref: 'Membership' },
    gym: { type: mongoose.Schema.Types.ObjectId, ref: 'Gym' }, // for owner revenue reports
    amount: { type: Number, required: true },
    currency: { type: String, default: 'AUD' },
    status: {
      type: String,
      enum: ['pending', 'succeeded', 'failed', 'refunded'],
      default: 'pending',
    },
    method: { type: String, enum: ['card', 'mock'], default: 'mock' },
    transactionId: { type: String, unique: true, sparse: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Payment', paymentSchema);
