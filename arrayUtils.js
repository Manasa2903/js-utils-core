/**
 * Array utilities with clean, composable functions
 */

/**
 * Get the first element or n elements from an array
 */
const head = (arr, n = 1) => {
  if (n === 1) return arr[0];
  return arr.slice(0, n);
};

/**
 * Get the last element or n elements from an array
 */
const tail = (arr, n = 1) => {
  if (n === 1) return arr[arr.length - 1];
  return arr.slice(-n);
};

/**
 * Flatten array by one level or completely
 */
const flatten = (arr, depth = Infinity) => {
  return arr.reduce((acc, val) => {
    if (Array.isArray(val) && depth > 0) {
      acc.push(...flatten(val, depth - 1));
    } else {
      acc.push(val);
    }
    return acc;
  }, []);
};

/**
 * Remove duplicate values, keeping first occurrence
 */
const unique = (arr, key = null) => {
  if (!key) return [...new Set(arr)];
  const seen = new Set();
  return arr.filter((item) => {
    const keyVal = key(item);
    if (seen.has(keyVal)) return false;
    seen.add(keyVal);
    return true;
  });
};

/**
 * Group array elements by a key function
 */
const groupBy = (arr, key) => {
  return arr.reduce((acc, item) => {
    const k = typeof key === "function" ? key(item) : item[key];
    if (!acc[k]) acc[k] = [];
    acc[k].push(item);
    return acc;
  }, {});
};

/**
 * Create chunks of specified size
 */
const chunk = (arr, size) => {
  const chunks = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
};

/**
 * Find the minimum or maximum value
 */
const minBy = (arr, key) => {
  return arr.reduce((min, item) => (key(item) < key(min) ? item : min));
};

const maxBy = (arr, key) => {
  return arr.reduce((max, item) => (key(item) > key(max) ? item : max));
};

/**
 * Sum array values
 */
const sum = (arr, key = null) => {
  return arr.reduce((acc, item) => {
    const val = key ? key(item) : item;
    return acc + (typeof val === "number" ? val : 0);
  }, 0);
};

/**
 * Deep clone an object or array
 */

const deepClone = (obj) => {
  if (obj === null || typeof obj !== "object") {
    return obj;
  }

  return structuredClone(obj);
};

module.exports = {
  head,
  tail,
  flatten,
  unique,
  groupBy,
  chunk,
  minBy,
  maxBy,
  sum,
  deepClone,
};
