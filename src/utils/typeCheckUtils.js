const getPrototypeName = (value) => {
  return Object.getPrototypeOf(value).constructor.name;
};

export const isString = (value) => {
  if (value === null || value === undefined) {
    return false;
  }
  return getPrototypeName(value) === "String";
};

export const isNumber = (value) => {
  if (value === null || value === undefined) {
    return false;
  }
  return getPrototypeName(value) === "Number";
};

export const isObject = (value) => {
  if (value === null || value === undefined) {
    return false;
  }
  return getPrototypeName(value) === "Object";
};

export const isArray = (value) => {
  if (value === null || value === undefined) {
    return false;
  }
  return getPrototypeName(value) === "Array";
};

export const isFunction = (value) => {
  if (value === null || value === undefined) {
    return false;
  }
  return getPrototypeName(value) === "Function";
};
