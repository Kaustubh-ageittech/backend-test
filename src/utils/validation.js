export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePhone = (phone) => {
  const re = /^[0-9]{10}$/;
  return re.test(phone.replace(/[-\s]/g, ""));
};

export const validateDOB = (dob) => {
  if (!dob) return false;
  const date = new Date(dob);
  const today = new Date();
  const age = today.getFullYear() - date.getFullYear();
  return age >= 18 && age <= 80;
};

export const validateName = (name) => {
  return name && name.trim().length >= 2 && name.trim().length <= 50;
};

export const validateForm = (form) => {
  const errors = {};

  if (!validateName(form.name)) {
    errors.name = "Name must be 2-50 characters";
  }

  if (!validateEmail(form.email)) {
    errors.email = "Invalid email format";
  }

  if (!validateDOB(form.dob)) {
    errors.dob = "Must be 18+ years old";
  }

  if (form.contact && !validatePhone(form.contact)) {
    errors.contact = "Invalid contact number (10 digits required)";
  }

  return { isValid: Object.keys(errors).length === 0, errors };
};
