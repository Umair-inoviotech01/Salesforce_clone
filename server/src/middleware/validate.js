const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DOMAIN_REGEX = /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}$/;

export function isValidEmail(value) {
  return emailFormatError(value) === '';
}

export function emailFormatError(value) {
  if (typeof value !== 'string' || !value.trim()) {
    return 'Enter valid email address.';
  }

  const email = value.trim().toLowerCase();
  if (email.length > 254 || !EMAIL_REGEX.test(email)) {
    return 'Enter valid email address.';
  }

  const domain = email.slice(email.lastIndexOf('@') + 1);
  if (!DOMAIN_REGEX.test(domain)) {
    return 'Enter an email address with a valid domain, such as name@company.com.';
  }

  return '';
}

export function passwordError(value) {
  if (typeof value !== 'string' || value.length === 0) {
    return 'Enter a password.';
  }
  if (value.length < 6) {
    return 'Password must be at least 6 characters.';
  }
  if (value.length > 72) {
    return 'Password must be 72 characters or fewer.';
  }
  if (/\s/.test(value)) {
    return 'Password cannot contain spaces.';
  }
  if (!/[A-Za-z]/.test(value) || !/\d/.test(value)) {
    return 'Password must include at least one letter and one number.';
  }
  return '';
}

export function isValidPhone(value) {
  if (typeof value !== 'string') return false;
  return value.replace(/\D/g, '').length >= 7;
}

export function validateLeadPayload(body = {}) {
  const source = body.source || 'contact';
  const errors = {};

  if (!isValidEmail(body.email)) {
    errors.email = 'Enter valid email address.';
  }

  if (source === 'starter-trial' || source === 'newsletter') {
    return {
      valid: Object.keys(errors).length === 0,
      errors,
    };
  }

  if (!String(body.firstName ?? '').trim()) errors.firstName = 'Enter first name.';
  if (!String(body.lastName ?? '').trim()) errors.lastName = 'Enter last name.';
  if (!String(body.jobTitle ?? '').trim()) errors.jobTitle = 'Enter job title.';
  if (!String(body.company ?? '').trim()) errors.company = 'Enter company name.';
  if (!isValidPhone(String(body.phone ?? ''))) {
    errors.phone = 'Enter valid phone number.';
  }

  if (source === 'contact' || source === 'sales-free-trial') {
    if (!String(body.companySize ?? '').trim()) {
      errors.employees = 'Select company size.';
    }
    const country = String(body.country ?? '').trim();
    if (
      (country === 'India' || country === 'United States') &&
      !String(body.stateProvince ?? '').trim()
    ) {
      errors.stateProvince = 'Select state/province.';
    }
  }

  if (source === 'contact' && !String(body.productInterest ?? '').trim()) {
    errors.productInterest = 'Select product interest';
  }

  if (source === 'sales-free-trial' && !body.agreedToTerms) {
    errors.agreed = 'Please agree to the Main Services Agreement to continue.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
