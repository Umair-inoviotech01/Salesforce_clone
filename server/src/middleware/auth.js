export async function protect(_req, res) {
  return res.status(401).json({
    success: false,
    message: 'Sign in with your email and password. Token authentication is not used.',
  });
}

export async function optionalAuth(_req, _res, next) {
  return next();
}

export function requireAdmin(req, res, next) {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Admin privileges required for this action.',
    });
  }
  return next();
}
