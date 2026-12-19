/**
 * Small, dependency-free form validation helpers.
 * Each validator returns an error message string, or '' when the value is valid.
 */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
// Accepts international formats: optional +, digits, spaces, dashes, brackets.
const PHONE_PATTERN = /^\+?[\d\s\-()]{7,20}$/

export function isValidEmail(value) {
  return EMAIL_PATTERN.test(value.trim())
}

export const validators = {
  required: (label) => (value) => (value.trim() ? '' : `${label} is required.`),

  email: (value) => {
    if (!value.trim()) return 'Email is required.'
    return isValidEmail(value) ? '' : 'Please enter a valid email address.'
  },

  phone: (value) => {
    if (!value.trim()) return 'Phone number is required.'
    const digits = value.replace(/\D/g, '')
    if (!PHONE_PATTERN.test(value.trim()) || digits.length < 7 || digits.length > 15) {
      return 'Please enter a valid phone number (7–15 digits).'
    }
    return ''
  },

  minLength: (label, min) => (value) => {
    if (!value.trim()) return `${label} is required.`
    return value.trim().length >= min ? '' : `${label} must be at least ${min} characters.`
  },

  address: (value) => {
    const trimmed = value.trim()
    if (!trimmed) return 'Address is required.'
    if (trimmed.length < 8) return 'Please enter your complete address (street, building, area).'
    if (!/\d/.test(trimmed) || !/[a-zA-Z]/.test(trimmed)) {
      return 'Address should include a street/house number and street name.'
    }
    return ''
  },

  postalCode: (value) => {
    const trimmed = value.trim()
    if (!trimmed) return 'Postal code is required.'
    return /^[A-Za-z0-9][A-Za-z0-9\s-]{2,9}$/.test(trimmed) ? '' : 'Please enter a valid postal code.'
  },
}

/**
 * Run a schema of validators over a values object.
 * @returns {object} errors keyed by field name (only fields with errors)
 */
export function validateForm(values, schema) {
  const errors = {}
  for (const [field, validate] of Object.entries(schema)) {
    const message = validate(values[field] ?? '')
    if (message) errors[field] = message
  }
  return errors
}
