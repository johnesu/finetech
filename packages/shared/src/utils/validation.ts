export const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
export const PHONE_REGEX = /^\+?[1-9]\d{1,14}$/;
export const AMOUNT_REGEX = /^\d+(\.\d{1,2})?$/;
export const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{8,}$/;
export const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const HEX_COLOR_REGEX = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;
export const CARD_NUMBER_REGEX = /^\d{16}$/;
export const CVV_REGEX = /^\d{3,4}$/;
export const SORT_CODE_REGEX = /^\d{2}-\d{2}-\d{2}$/;
export const ROUTING_NUMBER_REGEX = /^\d{9}$/;
export const BIC_SWIFT_REGEX = /^[A-Z]{6}[A-Z0-9]{2}([A-Z0-9]{3})?$/;
export const IBAN_REGEX = /^[A-Z]{2}\d{2}[A-Z0-9]{1,30}$/;

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

export function validateEmail(email: string): ValidationResult {
  if (!email) return { valid: false, error: 'Email is required' };
  if (email.length > 254) return { valid: false, error: 'Email is too long' };
  if (!EMAIL_REGEX.test(email)) return { valid: false, error: 'Invalid email format' };
  return { valid: true };
}

export function validatePhone(phone: string): ValidationResult {
  if (!phone) return { valid: false, error: 'Phone number is required' };
  const cleaned = phone.replace(/[\s\-()]/g, '');
  if (!PHONE_REGEX.test(cleaned)) {
    return { valid: false, error: 'Invalid phone number format' };
  }
  return { valid: true };
}

export function validateAmount(amount: number | string): ValidationResult {
  if (amount === undefined || amount === null || amount === '') {
    return { valid: false, error: 'Amount is required' };
  }
  const numAmount = typeof amount === 'string' ? parseFloat(amount) : amount;
  if (isNaN(numAmount)) return { valid: false, error: 'Amount must be a number' };
  if (numAmount <= 0) return { valid: false, error: 'Amount must be greater than 0' };
  if (numAmount > 999999999.99) return { valid: false, error: 'Amount exceeds maximum limit' };
  if (typeof amount === 'string' && !AMOUNT_REGEX.test(amount)) {
    return { valid: false, error: 'Invalid amount format' };
  }
  return { valid: true };
}

export function validatePassword(password: string): ValidationResult {
  if (!password) return { valid: false, error: 'Password is required' };
  if (password.length < 8) return { valid: false, error: 'Password must be at least 8 characters' };
  if (password.length > 128) return { valid: false, error: 'Password must be at most 128 characters' };
  if (!PASSWORD_REGEX.test(password)) {
    return {
      valid: false,
      error: 'Password must contain uppercase, lowercase, number, and special character',
    };
  }
  return { valid: true };
}

export function validateConfirmPassword(password: string, confirmPassword: string): ValidationResult {
  if (!confirmPassword) return { valid: false, error: 'Confirm password is required' };
  if (password !== confirmPassword) return { valid: false, error: 'Passwords do not match' };
  return { valid: true };
}

export function validateCardNumber(cardNumber: string): ValidationResult {
  if (!cardNumber) return { valid: false, error: 'Card number is required' };
  const cleaned = cardNumber.replace(/\s/g, '');
  if (!CARD_NUMBER_REGEX.test(cleaned)) {
    return { valid: false, error: 'Card number must be 16 digits' };
  }
  if (!luhnCheck(cleaned)) {
    return { valid: false, error: 'Invalid card number' };
  }
  return { valid: true };
}

export function validateCvv(cvv: string): ValidationResult {
  if (!cvv) return { valid: false, error: 'CVV is required' };
  if (!CVV_REGEX.test(cvv)) return { valid: false, error: 'CVV must be 3 or 4 digits' };
  return { valid: true };
}

export function validateSortCode(sortCode: string): ValidationResult {
  if (!sortCode) return { valid: false, error: 'Sort code is required' };
  if (!SORT_CODE_REGEX.test(sortCode)) {
    return { valid: false, error: 'Sort code must be in format XX-XX-XX' };
  }
  return { valid: true };
}

export function validateRoutingNumber(routingNumber: string): ValidationResult {
  if (!routingNumber) return { valid: false, error: 'Routing number is required' };
  if (!ROUTING_NUMBER_REGEX.test(routingNumber)) {
    return { valid: false, error: 'Routing number must be 9 digits' };
  }
  return { valid: true };
}

export function validateBicSwift(bic: string): ValidationResult {
  if (!bic) return { valid: false, error: 'BIC/SWIFT is required' };
  if (!BIC_SWIFT_REGEX.test(bic)) return { valid: false, error: 'Invalid BIC/SWIFT format' };
  return { valid: true };
}

export function validateIban(iban: string): ValidationResult {
  if (!iban) return { valid: false, error: 'IBAN is required' };
  const cleaned = iban.replace(/\s/g, '').toUpperCase();
  if (!IBAN_REGEX.test(cleaned)) return { valid: false, error: 'Invalid IBAN format' };
  if (cleaned.length > 34) return { valid: false, error: 'IBAN is too long' };
  return { valid: true };
}

export function validateUuid(uuid: string): ValidationResult {
  if (!uuid) return { valid: false, error: 'UUID is required' };
  if (!UUID_REGEX.test(uuid)) return { valid: false, error: 'Invalid UUID format' };
  return { valid: true };
}

export function validateRequired(value: unknown, fieldName: string): ValidationResult {
  if (value === undefined || value === null || value === '') {
    return { valid: false, error: `${fieldName} is required` };
  }
  return { valid: true };
}

export function validateMinLength(value: string, min: number, fieldName: string): ValidationResult {
  if (value.length < min) {
    return { valid: false, error: `${fieldName} must be at least ${min} characters` };
  }
  return { valid: true };
}

export function validateMaxLength(value: string, max: number, fieldName: string): ValidationResult {
  if (value.length > max) {
    return { valid: false, error: `${fieldName} must be at most ${max} characters` };
  }
  return { valid: true };
}

export function validateRange(
  value: number,
  min: number,
  max: number,
  fieldName: string,
): ValidationResult {
  if (value < min || value > max) {
    return { valid: false, error: `${fieldName} must be between ${min} and ${max}` };
  }
  return { valid: true };
}

function luhnCheck(cardNumber: string): boolean {
  let sum = 0;
  let isEven = false;
  for (let i = cardNumber.length - 1; i >= 0; i--) {
    let digit = parseInt(cardNumber[i]!, 10);
    if (isEven) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    isEven = !isEven;
  }
  return sum % 10 === 0;
}
