// Central error handler. Express recognises it by its four parameters.
function errorHandler(err, req, res, _next) {
  // Invalid ids (e.g. /api/requests/abc) and schema validation failures are bad input, not server errors.
  if (err.name === 'CastError') {
    return res.status(400).json({ message: `Invalid ${err.path}: ${err.value}` });
  }
  if (err.name === 'ValidationError') {
    return res.status(400).json({ message: err.message });
  }

  const status = err.status || err.statusCode || 500;

  if (status >= 500) {
    console.error(err);
    return res.status(status).json({ message: 'Internal server error' });
  }

  res.status(status).json({ message: err.message });
}

module.exports = errorHandler;
