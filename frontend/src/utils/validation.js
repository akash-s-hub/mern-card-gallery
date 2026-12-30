const EMAIL_REGEX = /^\S+@\S+\.\S+$/
const PHONE_REGEX = /^[0-9]{10}$/
const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"]
const MAX_PHOTO_SIZE = 2 * 1024 * 1024
export const MAX_BIO = 300

export const STEP_FIELDS = {
  1: ["fullname", "email", "photo"],
  2: ["dob", "age", "country", "gender"],
  3: ["phone", "bio", "newsletter"]
}

// same calculation as the backend
export const ageFromDob = (value) => {
  if (!value) return ""
  const dob = new Date(value)
  const today = new Date()
  if (isNaN(dob.getTime()) || dob > today) return ""

  let age = today.getFullYear() - dob.getUTCFullYear()
  const monthDiff = today.getMonth() - dob.getUTCMonth()
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getUTCDate())) age--
  return age
}

// each rule returns an error message, or "" if the value is fine
const rules = {
  fullname: ({ fullname }) => {
    if (!fullname.trim()) return "Full name is required"
    if (fullname.trim().length < 2) return "Full name must be at least 2 characters"
    return ""
  },
  email: ({ email }) => {
    if (!email.trim()) return "Email is required"
    return EMAIL_REGEX.test(email) ? "" : "Enter a valid email address"
  },
  photo: ({ photo, photoUrl }) => {
    if (!photo) return photoUrl ? "" : "Photo is required" // editing keeps the old photo
    if (!PHOTO_TYPES.includes(photo.type)) return "Photo must be a JPG, PNG or WebP image"
    return photo.size > MAX_PHOTO_SIZE ? "Photo must be 2 MB or smaller" : ""
  },
  dob: ({ dob }) => {
    if (!dob) return "Date of birth is required"
    const date = new Date(dob)
    if (isNaN(date.getTime())) return "Enter a valid date"
    if (date > new Date()) return "Date of birth cannot be in the future"
    return ageFromDob(dob) > 120 ? "Age cannot be more than 120" : ""
  },
  age: ({ age, dob }) => {
    if (age === "") return "Age is filled from your date of birth"
    return Number(age) === ageFromDob(dob) ? "" : "Age must match your date of birth"
  },
  gender: ({ gender }) =>
    ["male", "female", "other"].includes(gender) ? "" : "Gender is required",
  country: ({ country }) => (country.trim() ? "" : "Country is required"),
  phone: ({ phone }) => {
    if (!phone.trim()) return "Phone number is required"
    return PHONE_REGEX.test(phone) ? "" : "Phone number must be exactly 10 digits"
  },
  bio: ({ bio }) => (bio.length > MAX_BIO ? `Bio must be ${MAX_BIO} characters or less` : "")
}

// returns only the fields that have errors, in screen order
export const validateStep = (step, data) => {
  const errors = {}
  STEP_FIELDS[step].forEach((name) => {
    const message = rules[name]?.(data)
    if (message) errors[name] = message
  })
  return errors
}

// first form step (1, 2 or 3) that still has errors, or null if all are complete
export const firstIncompleteStep = (data) => {
  // age is worked out from dob here, so an old saved age can't block the user
  const fresh = { ...data, age: ageFromDob(data.dob) }
  const step = [1, 2, 3].find((n) => Object.keys(validateStep(n, fresh)).length > 0)
  return step ?? null
}