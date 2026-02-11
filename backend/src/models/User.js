const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a name'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Please provide an email'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please provide a valid email'],
  },
  password: {
    type: String,
    required: [true, 'Please provide a password'],
    minlength: 8,
    select: false, // Don't return password by default
  },
  department: {
    type: String,
    required: [true, 'Please provide a department'],
  },
  academicYear: {
    type: Number,
    required: [true, 'Please provide an academic year'],
  },
  subjects: [
    {
      subject: String,
      proficiency: {
        type: String,
        enum: ['Beginner', 'Intermediate', 'Advanced'],
        default: 'Beginner',
      },
    }
  ],
  learningStyle: {
    visual: { type: Number, default: 0 },
    auditory: { type: Number, default: 0 },
    readWrite: { type: Number, default: 0 },
    kinesthetic: { type: Number, default: 0 },
  },
  ratings: {
    average: { type: Number, default: 0 },
    total: { type: Number, default: 0 },
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  onboardingComplete: {
    type: Boolean,
    default: false,
  },
  interests: [String],
  availability: {
    type: Object,
    default: {},
  },
});

// Encrypt password before saving
userSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  this.password = await bcrypt.hash(this.password, 12);
});

// Instance method to check password
userSchema.methods.correctPassword = async function (candidatePassword, userPassword) {
  return await bcrypt.compare(candidatePassword, userPassword);
};

const User = mongoose.model('User', userSchema);

module.exports = User;
