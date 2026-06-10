const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    roomId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Room',
      required: true
    },
    roomType: {
      type: String,
      required: true,
      trim: true
    },
    facilities: [
      {
        type: String,
        trim: true
      }
    ],
    price: {
      type: Number,
      required: true,
      min: 0
    },
    paymentMethod: {
      type: String,
      enum: ['cash', 'bank', 'easypaisa', 'jazzcash', 'card'],
      default: 'cash'
    },
    paymentStatus: {
      type: String,
      enum: ['pending', 'partial', 'paid'],
      default: 'pending'
    },
    advancePayment: {
      type: Number,
      default: 0,
      min: 0
    },
    urgentBooking: {
      type: Boolean,
      default: false
    },
    status: {
      type: String,
      enum: ['active', 'cancelled', 'completed'],
      default: 'active'
    },
    bookingDate: {
      type: Date,
      default: Date.now
    },
    approvalStatus: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending'
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Booking', bookingSchema);
