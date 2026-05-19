export const REGEX = {
  size: /^.{8,}$/,
  number: /[0-9]/,
  specialChar: /[!@#$%^&*(),.?":{}|<>]/,
  upperLowerCase: /(?=.*[a-z])(?=.*[A-Z])/,
  engAndNum: /^[a-zA-Z0-9]+$/,
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
};
