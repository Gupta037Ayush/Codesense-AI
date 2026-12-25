
export const validateEmail = (email) => {
  if (!email.trim()) {
    return "Email is required.";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    return "Please enter a valid email address.";
  }

  return "";
};

export const validatePassword = (password) => {
  if (!password) {
    return "Password is required.";
  }

  if (password.length < 8) {
    return "Password must contain at least 8 characters.";
  }

  if (!/[A-Z]/.test(password)) {
    return "Include at least one uppercase letter.";
  }

  if (!/[a-z]/.test(password)) {
    return "Include at least one lowercase letter.";
  }

  if (!/[0-9]/.test(password)) {
    return "Include at least one number.";
  }

  return "";
};

export const validateSignup = ({ name, email, password, confirmPassword }) => {
  const errors = {};

  if (!name.trim()) {
    errors.name = "Full name is required.";
  }

  errors.email = validateEmail(email);
  errors.password = validatePassword(password);

  if (!confirmPassword) {
    errors.confirmPassword = "Please confirm your password.";
  } else if (password !== confirmPassword) {
    errors.confirmPassword = "Passwords do not match.";
  }

  return Object.fromEntries(
    Object.entries(errors).filter(([, value]) => value)
  );
};

export const validateLogin = ({ email, password }) => {
  const errors = {};

  errors.email = validateEmail(email);

  if (!password) {
    errors.password = "Password is required.";
  }

  return Object.fromEntries(
    Object.entries(errors).filter(([, value]) => value)
  );
};
