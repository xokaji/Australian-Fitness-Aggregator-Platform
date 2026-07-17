const mongoose = require('mongoose');

/**
 * Admin-managed plan catalogue (Module 10: Admin Dashboard manages these;
 * Module 6: users subscribe/upgrade/downgrade against them).
 * Kept as its own collection rather than a hardcoded enum so admins can
 * edit pricing without a code deploy.
 */
const planSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true }, // e.g. "Basic", "Standard", "Premium"
    tier: { type: Number, required: true }, // 1,2,3 - used to detect upgrade vs downgrade
    price: { type: Number, required: true },
    billingCycle: { type: String, enum: ['monthly', 'annual'], default: 'monthly' },
    features: [String],
    gymAccess: { type: String, enum: ['single', 'regional', 'all'], default: 'single' },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Plan', planSchema);
