const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(value) {
  return typeof value === 'string' && EMAIL_REGEX.test(value.trim());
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
