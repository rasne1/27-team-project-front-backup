export const REGEX = Object.freeze({
  SIZE: /^.{8,}$/,
  NUMBER: /[0-9]/,
  SPECIAL_CHAR: /[!@#$%^&*(),.?":{}|<>]/,
  UPPER_LOWER: /(?=.*[a-z])(?=.*[A-Z])/,
  EMAIL: /^[a-zA-Z0-9]+@[a-zA-Z0-9]+\.[a-zA-Z0-9]+$/,
  ID: /^[a-zA-Z0-9]{5,}$/,
});
