/**
 * Object utilities with functional approach
 */

/**
 * Deep clone using structuredClone or fallback
 */
const clone = (obj) => {
  if (typeof structuredClone === "function") {
    return structuredClone(obj);
  }
  // Fallback for older environments
  return JSON.parse(JSON.stringify(obj));
};

/**
 * Pick specified keys from object
 */
const pick = (obj, keys) => {
  return keys.reduce((acc, key) => {
    if (key in obj) acc[key] = obj[key];
    return acc;
  }, {});
};

/**
 * Omit specified keys from object
 */
const omit = (obj, keys) => {
  const keySet = new Set(keys);
  return Object.entries(obj).reduce((acc, [key, val]) => {
    if (!keySet.has(key)) acc[key] = val;
    return acc;
  }, {});
};

/**
 * Merge multiple objects (shallow)
 */
const merge = (...objects) => {
  return Object.assign({}, ...objects);
};

/**
 * Deep merge objects
 */
const deepMerge = (target, ...sources) => {
  if (!sources.length) return target;

  const result = clone(target);

  for (const source of sources) {
    for (const key in source) {
      if (source.hasOwnProperty(key)) {
        if (isPlainObject(source[key]) && isPlainObject(result[key])) {
          result[key] = deepMerge(result[key], source[key]);
        } else {
          result[key] = source[key];
        }
      }
    }
  }

  return result;
};

/**
 * Check if value is a plain object
 */
const isPlainObject = (val) => {
  return val !== null && typeof val === "object" && val.constructor === Object;
};

/**
 * Flatten nested object with dot notation
 */
const flatten = (obj, prefix = "") => {
  const result = {};

  const traverse = (current, key) => {
    const newKey = prefix ? `${prefix}.${key}` : key;

    if (isPlainObject(current[key]) && Object.keys(current[key]).length > 0) {
      traverse(current[key], "");
      for (const k in current[key]) {
        traverse(current[key], k);
      }
    } else {
      result[newKey] = current[key];
    }
  };

  for (const key in obj) {
    traverse(obj, key);
  }

  return result;
};

/**
 * Get nested object value safely
 */
const get = (obj, path, defaultValue = undefined) => {
  const keys = path.split(".");
  let result = obj;

  for (const key of keys) {
    if (result == null) return defaultValue;
    result = result[key];
  }

  return result !== undefined ? result : defaultValue;
};

/**
 * Set nested object value
 */
const set = (obj, path, value) => {
  const keys = path.split(".");
  let current = obj;

  for (let i = 0; i < keys.length - 1; i++) {
    const key = keys[i];
    if (!(key in current) || typeof current[key] !== "object") {
      current[key] = {};
    }
    current = current[key];
  }

  current[keys[keys.length - 1]] = value;
  return obj;
};

module.exports = {
  clone,
  pick,
  omit,
  merge,
  deepMerge,
  isPlainObject,
  flatten,
  get,
  set,
};
