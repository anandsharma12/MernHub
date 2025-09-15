const errorMiddleware = (err, req, res, next) => {
  const status = err.status || 500;
  const message = err.message || "Backend issue";
  const extraDetails = err.extraDetails || "Backend issue";

  return res.status(status).json({ message, extraDetails });
};

module.exports = errorMiddleware;
