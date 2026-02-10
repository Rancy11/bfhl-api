module.exports = (err, req, res, next) => {
  console.error(err);

  const statusCode = err.status || 500;
  const message =
    err.message || "Internal Server Error";

  res.status(statusCode).json({
    is_success: false,
    message
  });
};
