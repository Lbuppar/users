const notFound = (req, res, next) => {
  res.status(404).json({ message: "Resource not found", success: false });
};

const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";
  res.status(statusCode).json({ message, success: false });
};

export { notFound, errorHandler };
