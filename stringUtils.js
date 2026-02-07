/**
 * String utilities with common transformations
 */

/**
 * Convert string to camelCase
 */
const camelCase = (str) => {
  return str
    .replace(/[-_\s](.)/g, (_, char) => char.toUpperCase())
    .replace(/^(.)/, (char) => char.toLowerCase());
};

/**
 * Convert string to snake_case
 */
const snakeCase = (str) => {
  return str
    .replace(/([A-Z])/g, "_$1")
    .replace(/[-\s]/g, "_")
    .toLowerCase()
    .replace(/^_/, "");
};

/**
 * Convert string to PascalCase
 */
const pascalCase = (str) => {
  return str
    .split(/[-_\s]/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join("");
};

/**
 * Convert string to kebab-case
 */
const kebabCase = (str) => {
  return str
    .replace(/([A-Z])/g, "-$1")
    .replace(/[-_\s]+/g, "-")
    .toLowerCase()
    .replace(/^-/, "");
};

/**
 * Capitalize first letter
 */
const capitalize = (str) => {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

/**
 * Repeat string n times
 */
const repeat = (str, n) => {
  return str.repeat(Math.max(0, n));
};

/**
 * Pad string to desired length
 */
const padStart = (str, length, padString = " ") => {
  return String(str).padStart(length, padString);
};

const padEnd = (str, length, padString = " ") => {
  return String(str).padEnd(length, padString);
};

/**
 * Truncate string with ellipsis
 */
const truncate = (str, length, suffix = "...") => {
  if (str.length <= length) return str;
  return str.slice(0, length - suffix.length) + suffix;
};

/**
 * Check if string starts with prefix
 */
const startsWith = (str, prefix) => {
  return String(str).startsWith(prefix);
};

/**
 * Check if string ends with suffix
 */
const endsWith = (str, suffix) => {
  return String(str).endsWith(suffix);
};

/**
 * Remove whitespace from both ends
 */
const trim = (str) => {
  return String(str).trim();
};

/**
 * Reverse a string
 */
const reverse = (str) => {
  return String(str).split("").reverse().join("");
};

module.exports = {
  camelCase,
  snakeCase,
  pascalCase,
  kebabCase,
  capitalize,
  repeat,
  padStart,
  padEnd,
  truncate,
  startsWith,
  endsWith,
  trim,
  reverse,
};
