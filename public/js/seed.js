const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const dotenv = require('dotenv');

const User = require('../../models/User');
const Room = require('../../models/Room');

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');

    await User.deleteMany({ email: 'admin@hostel.com' });
    await Room.deleteMany({});

    const hashedPassword = await bcrypt.hash('admin123', 10);

    await User.create({
      name: 'System Admin',
      fatherName: 'Admin Father',
      cnic: '00000-0000000-0',
      phone: '03000000000',
      address: 'Hostel Main Office',
      city: 'Lahore',
      country: 'Pakistan',
      email: 'admin@hostel.com',
      username: 'admin',
      password: hashedPassword,
      role: 'admin',
      profileApproved: true,
      profileImage: 'default.png'
    });

    await Room.insertMany([
      {
        type: 'Single Room',
        price: 8000,
        facilities: ['WiFi', 'Bed', 'Study Table', 'Attached Bath'],
        availability: true,
        image: 'default-room.jpg'
      },
      {
        type: 'Double Sharing',
        price: 12000,
        facilities: ['WiFi', '2 Beds', 'Cupboard', 'Fan'],
        availability: true,
        image: 'default-room.jpg'
      },
      {
        type: 'Premium Room',
        price: 18000,
        facilities: ['AC', 'WiFi', 'Attached Bath', 'Wardrobe', 'Study Table'],
        availability: true,
        image: 'default-room.jpg'
      }
    ]);

    console.log('Seed data inserted successfully');
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error.message);
    process.exit(1);
  }
};

seedData();
