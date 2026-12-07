export function notFound(req, res) {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
}

export function errorHandler(err, _req, res, _next) {
  if (err?.name === 'ValidationError') {
    const errors = {};
    for (const [field, detail] of Object.entries(err.errors || {})) {
      errors[field] = detail.message;
    }
    return res.status(400).json({
      success: false,
      message: 'Validation failed.',
      errors,
    });
  }

  if (err?.code === 11000) {
    const field = Object.keys(err.keyPattern || {})[0] || 'field';
    return res.status(409).json({
      success: false,
      message: `A record with that ${field} already exists.`,
      errors: { [field]: `This ${field} is already in use.` },
    });
  }

  if (err?.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: `Invalid identifier for ${err.path}.`,
    });
  }

  const statusCode = err?.statusCode || 500;
  return res.status(statusCode).json({
    success: false,
    message: err?.message || 'Internal server error.',
    ...(process.env.NODE_ENV === 'development' && statusCode === 500
      ? { stack: err?.stack }
      : {}),
  });
}
