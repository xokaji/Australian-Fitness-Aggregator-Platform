const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: 60,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Enter a valid email address'],
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: 8,
      select: false, // never returned by default in queries
    },
    phone: {
      type: String,
      trim: true,
    },
    avatar: {
      type: String,
      default: '',
    },
    role: {
      type: String,
      enum: ['user', 'gym_owner', 'admin'],
      default: 'user',
    },
    // Module 7: favourite gym shown on dashboard
    favouriteGyms: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Gym',
      },
    ],
    isVerified: {
      type: Boolean,
      default: false,
    },
    // Forgot / Reset password (Module 1)
    resetPasswordToken: String,
    resetPasswordExpire: Date,
    // Refresh token rotation support for JWT auth
    refreshTokenHash: String,
  },
  { timestamps: true }
);

// Hash password before save whenever it changes
userSchema.pre('save', async function hashPassword(next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.methods.comparePassword = function comparePassword(candidate) {
  return bcrypt.compare(candidate, this.password);
};

// Generates a raw reset token, stores only its hash, returns the raw token
// (raw token goes in the emailed link; hash sits in the DB so a DB leak
// alone can't be used to reset accounts).
userSchema.methods.createPasswordResetToken = function createPasswordResetToken() {
  const rawToken = crypto.randomBytes(32).toString('hex');
  this.resetPasswordToken = crypto.createHash('sha256').update(rawToken).digest('hex');
  const expiresMin = Number(process.env.RESET_TOKEN_EXPIRES_MIN || 15);
  this.resetPasswordExpire = Date.now() + expiresMin * 60 * 1000;
  return rawToken;
};

module.exports = mongoose.model('User', userSchema);
