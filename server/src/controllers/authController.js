import { emailFormatError, passwordError } from '../middleware/validate.js';
import { User } from '../models/User.js';

const DOMAIN_LABEL = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;

function splitName(value) {
  const parts = String(value || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return { firstName: '', lastName: '' };
  if (parts.length === 1) return { firstName: parts[0], lastName: '' };
  return { firstName: parts[0], lastName: parts.slice(1).join(' ') };
}

function resolveName(body = {}) {
  const candidates = [
    body.name,
    body.fullName,
    [body.firstName, body.lastName]
      .map((part) => (typeof part === 'string' ? part.trim() : ''))
      .filter(Boolean)
      .join(' '),
    body.username,
  ];

  for (const value of candidates) {
    if (typeof value === 'string' && value.trim()) {
      return value.trim();
    }
  }
  return '';
}

function sendAuthSuccess(res, status, message, user) {
  return res.status(status).json({
    success: true,
    message,
    data: {
      requiresVerification: false,
      email: user.email,
      registered: true,
      user: user.toPublicJSON(),
    },
  });
}

function validationError(res, message, field) {
  return res.status(400).json({
    success: false,
    message,
    ...(field ? { errors: { [field]: message } } : {}),
  });
}

export async function register(req, res, next) {
  try {
    const {
      email,
      username,
      password,
      confirmPassword,
      name,
      firstName = '',
      lastName = '',
      company = '',
      method = 'Trailblazer',
      provider = 'Email',
      locale = 'en-in',
    } = req.body || {};

    const emailError = emailFormatError(email);
    if (emailError) return validationError(res, emailError, 'email');

    const pwError = passwordError(password);
    if (pwError) return validationError(res, pwError, 'password');

    if (confirmPassword !== undefined && String(confirmPassword) !== password) {
      return validationError(res, 'Passwords do not match.', 'confirmPassword');
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existing = await User.findOne({ email: normalizedEmail }).select('+passwordHash');
    if (existing?.passwordHash) {
      return res.status(409).json({
        success: false,
        message: 'An account with this email already exists.',
        errors: { email: 'An account with this email already exists.' },
      });
    }

    const user =
      existing ||
      new User({
        email: normalizedEmail,
        username: String(username || normalizedEmail).trim().toLowerCase(),
      });

    const resolvedName = resolveName({ name, firstName, lastName });
    const nameParts = splitName(resolvedName);
    user.name = resolvedName;
    user.firstName = String(firstName).trim() || nameParts.firstName;
    user.lastName = String(lastName).trim() || nameParts.lastName;
    user.company = String(company).trim();
    user.authMethod = method;
    user.provider = provider;
    user.locale = String(locale || 'en-in').trim().toLowerCase() || 'en-in';
    user.accountStatus = 'registered';
    user.isEmailVerified = true;
    user.lastLoginAt = new Date();
    if (!user.username) user.username = normalizedEmail;
    await user.setPassword(password);
    await user.save();

    return sendAuthSuccess(
      res,
      existing ? 200 : 201,
      'Account registered.',
      user,
    );
  } catch (error) {
    return next(error);
  }
}

export async function requestVerificationCode(req, res, next) {
  try {
    const {
      email,
      method = 'Starter Free Trial',
      provider = 'Email',
      locale = 'en-in',
    } = req.body || {};

    const emailError = emailFormatError(email);
    if (emailError) return validationError(res, emailError, 'email');

    const normalizedEmail = email.trim().toLowerCase();
    const isGetStarted = method === 'Starter Free Trial';
    let user = await User.findOne({ email: normalizedEmail });

    if (!user && !isGetStarted) {
      return res.status(400).json({
        success: false,
        message: 'No account found for that email. Sign up first, then log in.',
      });
    }

    if (!user) {
      user = new User({
        email: normalizedEmail,
        username: normalizedEmail,
        locale: String(locale || 'en-in').trim().toLowerCase() || 'en-in',
      });
    }

    user.authMethod = method;
    user.provider = provider;
    user.accountStatus = 'registered';
    user.isEmailVerified = true;
    user.lastLoginAt = new Date();
    await user.save();

    return sendAuthSuccess(
      res,
      200,
      isGetStarted
        ? 'You are registered for the Starter free trial.'
        : 'Logged in successfully.',
      user,
    );
  } catch (error) {
    return next(error);
  }
}

export async function verifyEmail(_req, res) {
  return res.status(400).json({
    success: false,
    message: 'Email verification is not used. Sign up or log in with your email and password.',
  });
}

export async function resendVerification(_req, res) {
  return res.status(400).json({
    success: false,
    message: 'Verification email is not sent.',
  });
}

export async function login(req, res, next) {
  try {
    const {
      username,
      email,
      password,
      method = 'Salesforce',
      provider = 'Password',
    } = req.body || {};

    const identifier = String(username || email || '').trim().toLowerCase();
    if (!identifier || typeof password !== 'string' || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please enter your username and password.',
      });
    }

    if (identifier.includes('@')) {
      const emailError = emailFormatError(identifier);
      if (emailError) return validationError(res, emailError, 'email');
    }

    const existing = await User.findOne({
      $or: [{ email: identifier }, { username: identifier }],
    }).select('+passwordHash');

    if (!existing?.passwordHash) {
      return res.status(401).json({
        success: false,
        message:
          "Please check your username and password. If you still can't log in, sign up for an account.",
      });
    }

    const matches = await existing.comparePassword(password);
    if (!matches) {
      return res.status(401).json({
        success: false,
        message:
          "Please check your username and password. If you still can't log in, contact your Salesforce administrator.",
      });
    }

    existing.authMethod = method;
    existing.provider = provider;
    existing.accountStatus = 'registered';
    existing.lastLoginAt = new Date();
    await existing.save();

    return sendAuthSuccess(res, 200, 'Logged in successfully.', existing);
  } catch (error) {
    return next(error);
  }
}

export async function googleLogin(_req, res) {
  return res.status(400).json({
    success: false,
    message: 'Google sign-in is not used. Continue on the signup page.',
  });
}

export async function ssoLogin(req, res, next) {
  try {
    const {
      email,
      customDomain = '',
      method = 'Trailblazer',
      provider = 'Email',
      locale = 'en-in',
    } = req.body || {};

    let normalizedEmail = String(email || '').trim().toLowerCase();
    const cleanDomain = String(customDomain || '')
      .trim()
      .toLowerCase()
      .replace(/^https?:\/\//i, '')
      .replace(/\.my\.salesforce\.com.*$/i, '');

    if (method === 'Salesforce Custom Domain') {
      if (!cleanDomain || !DOMAIN_LABEL.test(cleanDomain)) {
        return validationError(res, 'Enter a valid custom domain name.', 'customDomain');
      }
      if (!normalizedEmail) {
        normalizedEmail = `admin@${cleanDomain}.my.salesforce.com`;
      }
    }

    const emailError = emailFormatError(normalizedEmail);
    if (emailError) return validationError(res, emailError, 'email');

    let user = await User.findOne({ email: normalizedEmail });
    if (!user) {
      user = new User({
        email: normalizedEmail,
        username: cleanDomain ? `${cleanDomain}.my.salesforce.com` : normalizedEmail,
        locale: String(locale || 'en-in').trim().toLowerCase() || 'en-in',
      });
    }

    user.authMethod = method;
    user.provider = provider;
    if (cleanDomain) user.customDomain = cleanDomain;
    user.accountStatus = 'registered';
    user.isEmailVerified = true;
    user.lastLoginAt = new Date();
    await user.save();

    return sendAuthSuccess(res, 200, 'Signed in successfully.', user);
  } catch (error) {
    return next(error);
  }
}

export async function forgotPassword(req, res, next) {
  try {
    const identifier = String(req.body?.username || req.body?.email || '').trim();
    if (!identifier) {
      return res.status(400).json({
        success: false,
        message: 'Enter your username to continue.',
      });
    }

    return res.status(200).json({
      success: true,
      message:
        'Password reset email is not sent. Log in with the username and password you registered.',
    });
  } catch (error) {
    return next(error);
  }
}

export async function getMe(req, res) {
  return res.status(200).json({
    success: true,
    data: {
      user: req.user.toPublicJSON(),
    },
  });
}

export async function updateProfile(req, res, next) {
  try {
    const { company, locale } = req.body || {};
    const resolvedName = resolveName(req.body || {});
    if (resolvedName) {
      const nameParts = splitName(resolvedName);
      req.user.name = resolvedName;
      req.user.firstName = nameParts.firstName;
      req.user.lastName = nameParts.lastName;
    }
    if (typeof company === 'string') req.user.company = company.trim();
    if (typeof locale === 'string' && locale.trim()) {
      req.user.locale = locale.trim().toLowerCase();
    }

    await req.user.save();
    return res.status(200).json({
      success: true,
      message: 'Profile updated successfully.',
      data: { user: req.user.toPublicJSON() },
    });
  } catch (error) {
    return next(error);
  }
}

export async function updateLocale(req, res, next) {
  try {
    const locale = String(req.body?.locale || '').trim().toLowerCase();
    if (!locale) {
      return res.status(400).json({
        success: false,
        message: 'Locale is required.',
      });
    }

    req.user.locale = locale;
    await req.user.save();

    return res.status(200).json({
      success: true,
      message: 'Locale preference saved.',
      data: { user: req.user.toPublicJSON() },
    });
  } catch (error) {
    return next(error);
  }
}

export function logout(_req, res) {
  return res.status(200).json({
    success: true,
    message: 'Signed out successfully.',
  });
}
