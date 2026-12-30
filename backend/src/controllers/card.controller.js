const mongoose = require("mongoose");
const Card = require("../models/card.model");
const { uploadToCloudinary, deleteFromCloudinary } = require("../services/cloudinary.service")
const { validateFields } = require("../utils/validateFields")

const getAllCards = async (req, res) => {
  const cards = await Card.find().sort({ createdAt: -1 });

  return res.status(200).json({
    success: true,
    message: "all cards fetched successfully",
    cards
  })
}

const getCard = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid ID"
    })
  }

  const card = await Card.findById(id);

  if (!card) {
    return res.status(400).json({
      success: false,
      message: "card not found"
    })
  }

  return res.status(200).json({
    success: true,
    message: "card fetched successfully",
    card
  })
}

const createCard = async (req, res) => {
  const { fullname, email, country, phone, dob, age, gender, bio, newsletter } = req.body;

  const { valid, errors } = validateFields(req.body);

  if (!valid) {
    return res.status(400).json({
      success: false,
      message: "validation error",
      errors
    })
  }

  const [emailTaken, phoneTaken] = await Promise.all([
    Card.findOne({ email }),
    Card.findOne({ phone })
  ])

  if (emailTaken || phoneTaken) {
    const conflictErrors = [];
    if (emailTaken) conflictErrors.push("Email already exists")
    if (phoneTaken) conflictErrors.push("Phone number already exists")
    return res.status(409).json({
      success: false,
      message: conflictErrors.join(" | "),
      conflictErrors
    })
  }

  let result;
  if (req.file) {
    result = await uploadToCloudinary(req.file)
  }

  const newCard = await Card.create({
    fullname, email, country, phone, dob, age, gender, bio, newsletter,
    photoUrl: result?.secure_url, photoPublicId: result?.public_id
  })

  return res.status(201).json({
    success: true,
    message: "card created successfully",
    card: newCard
  })
}

const editCard = async (req, res) => {
  const { fullname, email, country, phone, dob, age, gender, bio, newsletter } = req.body;
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid ID"
    })
  }

  const card = await Card.findById(id);

  if (!card) {
    return res.status(400).json({
      success: false,
      message: "card not found"
    })
  }

  const { valid, errors } = validateFields(req.body);

  if (!valid) {
    return res.status(400).json({
      success: false,
      message: "validation error",
      errors
    })
  }

  const [emailTaken, phoneTaken] = await Promise.all([
    Card.findOne({ email, _id: { $ne: id } }),
    Card.findOne({ phone, _id: { $ne: id } })
  ])

  if (emailTaken || phoneTaken) {
    const conflictErrors = [];
    if (emailTaken) conflictErrors.push("Email already exists");
    if (phoneTaken) conflictErrors.push("Phone number already exists");
    return res.status(409).json({
      success: false,
      message: conflictErrors.join(" | "),
      conflictErrors
    })
  }

  const updateData = {
    fullname, email, country, phone, dob, age, gender, bio, newsletter
  }

  let result;
  if (req.file) {
    result = await uploadToCloudinary(req.file)
    if (card.photoPublicId) {
      await deleteFromCloudinary(card.photoPublicId);
    }
    updateData.photoUrl = result.secure_url;
    updateData.photoPublicId = result.public_id;
  }

  const updatedCard = await Card.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true
  })

  return res.status(200).json({
    success: true,
    message: "card updated successfully",
    card: updatedCard
  })

}

const deleteCard = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid card ID"
    })
  }

  const deletedCard = await Card.findByIdAndDelete(id);

  if (!deletedCard) {
    return res.status(404).json({
      success: false,
      message: "card not found"
    })
  }

  if (deletedCard.photoPublicId) {
    await deleteFromCloudinary(deletedCard.photoPublicId);
  }

  return res.status(200).json({
    success: true,
    message: "card deleted successfully"
  })
}

module.exports = {
  getAllCards,
  getCard,
  createCard,
  editCard,
  deleteCard
}