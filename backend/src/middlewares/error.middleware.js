const multer = require("multer");

// Express recognises an error handler by its 4 arguments, so keep `next`
const errorHandler = (err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    const message = err.code === "LIMIT_FILE_SIZE"
      ? "Photo must be 2 MB or smaller"
      : "Invalid file upload";
    return res.status(400).json({ success: false, message, errors: { photo: message } });
  }

  // two requests saving the same email/phone at the same moment
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || "field";
    const message = `${field === "phone" ? "Phone number" : "Email"} already exists`;
    return res.status(409).json({ success: false, message, errors: { [field]: message } });
  }

  const status = err.status || err.http_code || 500;
  if (status >= 500) console.error(err);

  const message = status >= 500 ? "Something went wrong, please try again" : err.message;
  return res.status(status).json({
    success: false,
    message,
    ...(err.field && { errors: { [err.field]: message } }),
  });
};

module.exports = errorHandler;