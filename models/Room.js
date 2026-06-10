const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      required: [true, 'Room type is required'],
      trim: true
    },
    price: {
      type: Number,
      required: [true, 'Room price is required'],
      min: 0
    },
    facilities: [
      {
        type: String,
        trim: true
      }
    ],
    availability: {
      type: Boolean,
      default: true
    },
    image: {
      type: String,
      default: 'default-room.jpg'
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Room', roomSchema);
