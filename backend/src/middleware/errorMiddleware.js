
const errorMiddleware = (err, req, res, next) => {
  console.error("API Error:", err);

  // If response has already been sent, delegate to Express.
  if (res.headersSent) {
    return next(err);
  }

  // Mongoose validation errors.
  if (err.name === "ValidationError") {
    return res.status(400).json({
      success: false,
      message: "Validation failed.",
      errors: Object.values(err.errors).map(
        (error) => error.message
      ),
    });
  }

  // MongoDB duplicate key errors.
  if (err.code === 11000) {
    return res.status(409).json({
      success: false,
      message: "A record with this value already exists.",
    });
  }

  // Invalid MongoDB ObjectId.
  if (err.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: "Invalid resource ID.",
    });
  }

  // Default server error.
  return res.status(500).json({
    success: false,
    message: "Something went wrong while processing your request.",
  });
};

export default errorMiddleware;
