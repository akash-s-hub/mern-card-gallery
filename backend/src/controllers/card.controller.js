const mongoose = require("mongoose");
const Card = require("../models/card.model");
const { uploadToCloudinary, deleteFromCloudinary } = require("../services/cloudinary.service")
const { validateFields } = require("../utils/validateFields");
const { calculateAge } = require("../utils/calculateAge");

// FormData sends each line break as "\r\n" (2 characters), the browser counts 1
const cleanBody = (body = {}) => ({
  ...body,
  ...(typeof body.bio === "string" && { bio: body.bio.replace(/\r\n/g, "\n") })
})

const findConflicts = async (email, phone, excludeId) => {
  const notMe = excludeId ? { _id: { $ne: excludeId } } : {};
  const [emailTaken, phoneTaken] = await Promise.all([
    Card.findOne({ email, ...notMe }),
    Card.findOne({ phone, ...notMe })
  ])

  const errors = {};
  if (emailTaken) errors.email = "Email already exists";
  if (phoneTaken) errors.phone = "Phone number already exists";
  return errors;
}

const sendConflict = (res, errors) => res.status(409).json({
  success: false,
  message: Object.values(errors).join(" | "),
  errors,
  conflictErrors: Object.values(errors)
})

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
    return res.status(404).json({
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
  const body = cleanBody(req.body);
  const { fullname, email, country, phone, dob, gender, bio, newsletter } = body;

  const { errors } = validateFields(body);
  if (!req.file) errors.photo = "Photo is required!!";

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      success: false,
      message: "validation error",
      errors
    })
  }

  const conflicts = await findConflicts(email, phone);
  if (Object.keys(conflicts).length > 0) return sendConflict(res, conflicts);

  const result = await uploadToCloudinary(req.file);

  let newCard;
  try {
    newCard = await Card.create({
      fullname, email, country, phone, dob, gender, bio, newsletter,
      age: calculateAge(dob),
      photoUrl: result.secure_url, photoPublicId: result.public_id
    })
  } catch (error) {
    await deleteFromCloudinary(result.public_id); // don't leave an unused image
    throw error;
  }

  return res.status(201).json({
    success: true,
    message: "card created successfully",
    card: newCard
  })
}

const editCard = async (req, res) => {
  const body = cleanBody(req.body);
  const { fullname, email, country, phone, dob, gender, bio, newsletter } = body;
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid ID"
    })
  }

  const card = await Card.findById(id);

  if (!card) {
    return res.status(404).json({
      success: false,
      message: "card not found"
    })
  }

  const { valid, errors } = validateFields(body);

  if (!valid) {
    return res.status(400).json({
      success: false,
      message: "validation error",
      errors
    })
  }

  const conflicts = await findConflicts(email, phone, id);
  if (Object.keys(conflicts).length > 0) return sendConflict(res, conflicts);

  const updateData = {
    fullname, email, country, phone, dob, gender, bio, newsletter,
    age: calculateAge(dob)
  }

  let result;
  if (req.file) {
    result = await uploadToCloudinary(req.file)
    updateData.photoUrl = result.secure_url;
    updateData.photoPublicId = result.public_id;
  }

  let updatedCard;
  try {
    updatedCard = await Card.findByIdAndUpdate(id, updateData, {
      returnDocument: "after",
      runValidators: true
    })
  } catch (error) {
    await deleteFromCloudinary(result?.public_id); // remove the new image
    throw error;
  }

  if (!updatedCard) { // deleted while we were updating
    await deleteFromCloudinary(result?.public_id);
    return res.status(404).json({
      success: false,
      message: "card not found"
    })
  }

  // the database is updated, so the old image is safe to delete
  if (result) await deleteFromCloudinary(card.photoPublicId);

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