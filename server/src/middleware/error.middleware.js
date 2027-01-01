export function errorHandler(err, req, res, next) {
  const badInput = err.name === 'ValidationError' || err.name === 'CastError';
  const status = badInput ? 400 : err.status || 500;
  if (status === 500) console.error(err);
  res.status(status).json({ message: status === 500 ? 'Server error' : err.message });
}