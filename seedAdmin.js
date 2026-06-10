const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');

    const existingAdmin = await User.findOne({ email: 'niazattari2641@gmail.com' });

    if (existingAdmin) {
      console.log('Admin already exists');
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash('user123', 10);

    await User.create({
      name: 'System Admin',
      fatherName: 'Admin Father',
      cnic: '00000-0000000-0',
      phone: '03000000000',
      address: 'Hostel Main Office',
      city: 'Lahore',
      country: 'Pakistan',
      email: 'niazattari2641@gmail.com',
      username: 'admin',
      password: hashedPassword,
      role: 'user',
      profileApproved: true,
      profileImage: 'default.png'
    });

    console.log('Admin user created successfully');
    process.exit(0);
  } catch (error) {
    console.error('Seed admin error:', error.message);
    process.exit(1);
  }
};

seedAdmin();
