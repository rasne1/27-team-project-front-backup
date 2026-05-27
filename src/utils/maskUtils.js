export const maskName = (name) => {
  if (!name) {
    return "-";
  }
  if (name.length === 2) {
    return name[0] + "*";
  }

  if (name.length > 2) {
    return name[0] + "*".repeat(name.length - 2) + name[name.length - 1];
  }
  return name;
};

export const maskEmail = (email) => {
  if (!email) {
    return "-";
  }

  const [localPart, domainPart] = email.split("@");

  if (!domainPart || localPart.length <= 3) {
    return email;
  }

  return `${localPart.slice(0, 3)}${"*".repeat(
    localPart.length - 3,
  )}@${domainPart}`;
};
