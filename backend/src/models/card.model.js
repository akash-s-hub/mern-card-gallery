const mongoose = require("mongoose");

const cardSchema = new mongoose.Schema({
  fullname: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, "invalid e-mail"]
  },
  country: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    required: true,
    unique: true,
    match: [/^[0-9]{10}$/, "Phone number must be of 10 digits"]
  },
  dob: {
    type: Date,
    required: true,
  },
  age: {
    type: Number,
    required: true
  },
  gender: {
    type: String,
    enum: ["male", "female", "other"],
    required: true
  },
  photoUrl: {
    type: String,
  },
  photoPublicId: {
    type: String,
  },
  bio: {
    type: String
  },
  newsletter: {
    type: Boolean,
    default: false
  }
}, { timestamps: true })

const Card = mongoose.model("Card", cardSchema);

module.exports = Card;