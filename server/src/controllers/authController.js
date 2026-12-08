import crypto from 'node:crypto';
import { sendVerificationEmail } from '../config/mailer.js';
import { signToken } from '../middleware/auth.js';
import { isValidEmail } from '../middleware/validate.js';
import { User } from '../models/User.js';

function generateSingleUseCode() {
  return String(crypto.randomInt(100000, 1000000));
}

export async function register(req, res, next) {
  try {
    const {
      email,
      username,
      password,
      firstName = '',
      lastName = '',
      company = '',
      method = 'Trailblazer',
      provider = 'Email',
      locale = 'en-in',
    } = req.body || {};

    if (!isValidEmail(email)) {
      return res.status(400).json({
        success: false,
        message: 'Enter valid email address.',
        errors: { email: 'Enter valid email address.' },
      });
    }

    if (typeof password !== 'string' || password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters.',
        errors: { password: 'Password must be at least 6 characters.' },
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existing = await User.findOne({ email: normalizedEmail });
    if (existing) {
      return res.status(409).json({
        success: false,
        message: 'An account with this email already exists.',
        errors: { email: 'An account with this email already exists.' },
      });
    }

    const code = generateSingleUseCode();
    const user = new User({
      email: normalizedEmail,
      username: (username || normalizedEmail).trim().toLowerCase(),
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      company: company.trim(),
      authMethod: method,
      provider,
      locale,
      isEmailVerified: false,
      lastLoginAt: new Date(),
    });
    await user.setPassword(password);
    await user.setVerificationCode(code);
    await user.save();

    const mailResult = await sendVerificationEmail({
      to: normalizedEmail,
      code,
      firstName: user.firstName,
    });

    const token = signToken(user);
    return res.status(201).json({
      success: true,
      message: 'Account created. Check your inbox for your single-use verification code.',
      data: {
        requiresVerification: true,
        email: normalizedEmail,
        emailDelivered: mailResult.delivered,
        ...(mailResult.devMode && process.env.NODE_ENV !== 'production' ? { devCode: code } : {}),
        token,
        user: user.toPublicJSON(),
      },
    });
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

    if (!isValidEmail(email)) {
      return res.status(400).json({
        success: false,
        message: 'Enter valid email address.',
        errors: { email: 'Enter valid email address.' },
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const code = generateSingleUseCode();

    let user = await User.findOne({ email: normalizedEmail });
    if (!user) {
      user = new User({
        email: normalizedEmail,
        username: normalizedEmail,
        authMethod: method,
        provider,
        locale,
        isEmailVerified: false,
      });
    } else {
      user.authMethod = method;
      user.provider = provider;
    }

    await user.setVerificationCode(code);
    await user.save();

    const mailResult = await sendVerificationEmail({
      to: normalizedEmail,
      code,
      firstName: user.firstName,
    });

    return res.status(200).json({
      success: true,
      message: `We sent a single-use code to ${normalizedEmail}.`,
      data: {
        requiresVerification: true,
        email: normalizedEmail,
        emailDelivered: mailResult.delivered,
        ...(mailResult.devMode && process.env.NODE_ENV !== 'production' ? { devCode: code } : {}),
      },
    });
  } catch (error) {
    return next(error);
  }
}

export async function verifyEmail(req, res, next) {
  try {
    const email = String(req.body?.email ?? '').trim().toLowerCase();
    const code = String(req.body?.code ?? '').replace(/\D/g, '');

    if (!isValidEmail(email)) {
      return res.status(400).json({
        success: false,
        message: 'Enter valid email address.',
      });
    }

    if (code.length !== 6) {
      return res.status(400).json({
        success: false,
        message: 'Enter the 6-digit single-use code sent to your email.',
      });
    }

    const user = await User.findOne({ email }).select('+verificationCodeHash');
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'No account found for that email address.',
      });
    }

    const valid = await user.compareVerificationCode(code);
    if (!valid) {
      return res.status(400).json({
        success: false,
        message: 'Invalid or expired single-use code. Request a new code and try again.',
      });
    }

    user.isEmailVerified = true;
    user.verificationCodeHash = null;
    user.verificationExpiresAt = null;
    user.lastLoginAt = new Date();
    await user.save();

    const token = signToken(user);
    return res.status(200).json({
      success: true,
      message: 'Email verified successfully.',
      data: {
        token,
        user: user.toPublicJSON(),
      },
    });
  } catch (error) {
    return next(error);
  }
}

export async function resendVerification(req, res, next) {
  try {
    const email = String(req.body?.email ?? '').trim().toLowerCase();
    if (!isValidEmail(email)) {
      return res.status(400).json({
        success: false,
        message: 'Enter valid email address.',
      });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'No account found for that email address.',
      });
    }

    const code = generateSingleUseCode();
    await user.setVerificationCode(code);
    await user.save();

    const mailResult = await sendVerificationEmail({
      to: email,
      code,
      firstName: user.firstName,
    });

    return res.status(200).json({
      success: true,
      message: `A new single-use code has been sent to ${email}.`,
      data: {
        email,
        emailDelivered: mailResult.delivered,
        ...(mailResult.devMode && process.env.NODE_ENV !== 'production' ? { devCode: code } : {}),
      },
    });
  } catch (error) {
    return next(error);
  }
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
    if (!identifier || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please enter your username and password.',
      });
    }

    const existing = await User.findOne({
      $or: [{ email: identifier }, { username: identifier }],
    }).select('+passwordHash');

    if (!existing) {
      return res.status(401).json({
        success: false,
        message:
          "Please check your username and password. If you still can't log in, contact your Salesforce administrator or sign up for a new account.",
      });
    }

    if (existing.passwordHash) {
      const matches = await existing.comparePassword(String(password));
      if (!matches) {
        return res.status(401).json({
          success: false,
          message:
            "Please check your username and password. If you still can't log in, contact your Salesforce administrator.",
        });
      }
    } else {
      await existing.setPassword(String(password));
    }

    existing.authMethod = method;
    existing.provider = provider;
    existing.lastLoginAt = new Date();
    await existing.save();

    const token = signToken(existing);
    return res.status(200).json({
      success: true,
      message: 'Logged in successfully.',
      data: {
        token,
        user: existing.toPublicJSON(),
      },
    });
  } catch (error) {
    return next(error);
  }
}

export async function googleLogin(req, res, next) {
  try {
    const credential = String(req.body?.credential ?? '').trim();
    const accessToken = String(req.body?.accessToken ?? '').trim();
    const method = String(req.body?.method ?? 'Trailblazer').trim();

    if (!credential && !accessToken) {
      return res.status(400).json({
        success: false,
        message: 'Google authentication token is required.',
      });
    }

    let googleProfile = null;
    if (credential) {
      const verifyRes = await fetch(
        `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(credential)}`,
      );
      if (!verifyRes.ok) {
        return res.status(401).json({
          success: false,
          message: 'Invalid or expired Google credential.',
        });
      }
      const payload = await verifyRes.json();
      const expectedClientId = process.env.GOOGLE_CLIENT_ID?.trim();
      if (expectedClientId && payload.aud !== expectedClientId) {
        return res.status(401).json({
          success: false,
          message: 'Google token audience mismatch.',
        });
      }
      googleProfile = {
        sub: payload.sub,
        email: payload.email,
        firstName: payload.given_name || '',
        lastName: payload.family_name || '',
        avatar: payload.picture || '',
      };
    } else {
      const infoRes = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      if (!infoRes.ok) {
        return res.status(401).json({
          success: false,
          message: 'Unable to verify Google access token.',
        });
      }
      const payload = await infoRes.json();
      googleProfile = {
        sub: payload.sub,
        email: payload.email,
        firstName: payload.given_name || '',
        lastName: payload.family_name || '',
        avatar: payload.picture || '',
      };
    }

    if (!googleProfile?.email || !isValidEmail(googleProfile.email)) {
      return res.status(400).json({
        success: false,
        message: 'Google account did not provide a valid email address.',
      });
    }

    const normalizedEmail = googleProfile.email.trim().toLowerCase();
    let user = await User.findOne({ email: normalizedEmail });

    if (!user) {
      user = await User.create({
        email: normalizedEmail,
        username: normalizedEmail,
        firstName: googleProfile.firstName,
        lastName: googleProfile.lastName,
        avatar: googleProfile.avatar,
        googleId: googleProfile.sub,
        authMethod: method,
        provider: 'Google',
        isEmailVerified: true,
        lastLoginAt: new Date(),
      });
    } else {
      if (googleProfile.firstName && !user.firstName) user.firstName = googleProfile.firstName;
      if (googleProfile.lastName && !user.lastName) user.lastName = googleProfile.lastName;
      if (googleProfile.avatar) user.avatar = googleProfile.avatar;
      if (googleProfile.sub) user.googleId = googleProfile.sub;
      user.authMethod = method;
      user.provider = 'Google';
      user.isEmailVerified = true;
      user.lastLoginAt = new Date();
      await user.save();
    }

    const token = signToken(user);
    return res.status(200).json({
      success: true,
      message: 'Signed in with Google.',
      data: {
        token,
        user: user.toPublicJSON(),
      },
    });
  } catch (error) {
    return next(error);
  }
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

    if (method === 'Salesforce Custom Domain' && cleanDomain && !normalizedEmail) {
      normalizedEmail = `admin@${cleanDomain}.my.salesforce.com`;
    }

    if (!isValidEmail(normalizedEmail)) {
      return res.status(400).json({
        success: false,
        message: 'Enter valid email address.',
        errors: { email: 'Enter valid email address.' },
      });
    }

    let user = await User.findOne({ email: normalizedEmail });
    if (!user) {
      user = await User.create({
        email: normalizedEmail,
        username: cleanDomain ? `${cleanDomain}.my.salesforce.com` : normalizedEmail,
        authMethod: method,
        provider,
        customDomain: cleanDomain,
        locale,
        isEmailVerified: provider !== 'Email',
        lastLoginAt: new Date(),
      });
    } else {
      user.authMethod = method;
      user.provider = provider;
      if (cleanDomain) user.customDomain = cleanDomain;
      if (provider !== 'Email') user.isEmailVerified = true;
      user.lastLoginAt = new Date();
      await user.save();
    }

    const token = signToken(user);
    return res.status(200).json({
      success: true,
      message: 'Signed in successfully.',
      data: {
        token,
        user: user.toPublicJSON(),
      },
    });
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
        message: 'Enter your username to reset your password.',
      });
    }

    return res.status(200).json({
      success: true,
      message: `If an account exists for ${identifier}, reset instructions have been sent.`,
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
    const { firstName, lastName, company, locale } = req.body || {};
    if (typeof firstName === 'string') req.user.firstName = firstName.trim();
    if (typeof lastName === 'string') req.user.lastName = lastName.trim();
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
