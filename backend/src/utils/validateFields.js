const validateFields = (fields) => {
  const errors = {};

  if (!fields.fullname || !fields.fullname.trim()) {
    errors.fullname = "Full name is required!!";
  } else if (fields.fullname.trim().length < 2) {
    errors.fullname = "Full name must be of atleast 2 characters.";
  }

  if (!fields.email || !fields.email.trim()) {
    errors.email = "Email is required!!";
  } else if (!(/^\S+@\S+\.\S+$/.test(fields.email))) {
    errors.email = "Invalid email format";
  }

  if (!fields.country || !fields.country.trim()) {
    errors.country = "Country is required!!";
  }

  if (!fields.phone || !fields.phone.trim()) {
    errors.phone = "Phone number is required!!";
  } else if (!(/^[0-9]{10}$/).test(fields.phone)) {
    errors.phone = "Phone number must be exactly 10 digits";
  }

  if (!fields.dob) {
    errors.dob = "Date of Birth is required!!";
  } else {
    const dob = new Date(fields.dob);
    if (isNaN(dob.getTime())) {
      errors.dob = "Invalid Date of Birth.";
    } else if (dob > new Date()) {
      errors.dob = "Date of Birth cannot be in the future";
    }
  }

  if (fields.age === undefined || fields.age === null || fields.age === "") {
    errors.age = "Age is required!!";
  } else {
    const age = Number(fields.age);
    if (isNaN(age) || age < 0 || age > 120) {
      errors.age = "Age must be a valid number between 0 to 120";
    }
  }

  if (!fields.gender) {
    errors.gender = "Gender is required!!";
  } else if (!["male", "female", "other"].includes(fields.gender)) {
    errors.gender = "Gender must be male, female, or other";
  }

  if (fields.bio && fields.bio.length > 300) {
    errors.bio = "Bio must be under 300 characters";
  }

  if (fields.newsletter !== undefined && typeof fields.newsletter !== "boolean") {
    if (fields.newsletter !== "true" && fields.newsletter !== "false") {
      errors.newsletter = "Newsletter must be true or false";
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors
  }

}

module.exports = { validateFields };