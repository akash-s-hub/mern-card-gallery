const calculateAge = (dobValue) => {
  const dob = new Date(dobValue); // "YYYY-MM-DD" is read as UTC
  const today = new Date();

  let age = today.getFullYear() - dob.getUTCFullYear();
  const monthDiff = today.getMonth() - dob.getUTCMonth();

  // birthday hasn't come yet this year
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getUTCDate())) {
    age--;
  }
  return age;
};

module.exports = { calculateAge };