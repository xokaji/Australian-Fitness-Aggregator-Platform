const mongoose = require('mongoose');

const timetableEntrySchema = new mongoose.Schema(
  {
    className: { type: String, required: true },
    instructor: String,
    dayOfWeek: {
      type: String,
      enum: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      required: true,
    },
    startTime: { type: String, required: true }, // "06:00"
    endTime: { type: String, required: true }, // "07:00"
    capacity: { type: Number, default: 20 },
  },
  { _id: true }
);

const gymSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, index: true },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    description: { type: String, maxlength: 2000 },

    address: {
      street: String,
      suburb: { type: String, required: true },
      state: {
        type: String,
        enum: ['NSW', 'VIC', 'QLD', 'WA', 'SA', 'TAS', 'ACT', 'NT'],
        required: true,
      },
      postcode: { type: String, required: true },
    },

    // GeoJSON point - powers "gyms near me" search and the map view (Module 3)
    location: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], required: true }, // [lng, lat]
    },

    facilities: [
      {
        type: String,
        enum: [
          'Pool', 'Sauna', 'Free Weights', 'Cardio Zone', 'Group Classes',
          'Personal Training', 'Parking', 'Showers', 'Lockers', 'Crossfit Box',
          'Boxing Ring', 'Yoga Studio', 'Basketball Court',
        ],
      },
    ],

    images: [{ type: String }], // gallery (Module 3)

    timetable: [timetableEntrySchema],

    capacity: { type: Number, default: 100 }, // max concurrent check-ins

    priceFrom: { type: Number, default: 0 }, // used for search filters

    rating: { type: Number, default: 0, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0 },

    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

gymSchema.index({ location: '2dsphere' }); // geo search
gymSchema.index({ name: 'text', 'address.suburb': 'text' }); // text search (Module 2)

module.exports = mongoose.model('Gym', gymSchema);
