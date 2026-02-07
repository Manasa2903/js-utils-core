/**
 * Type checking utilities
 */

/**
 * Get exact type of value
 */
const typeOf = (val) => {
  if (val === null) return "null";
  if (val === undefined) return "undefined";
  if (Array.isArray(val)) return "array";
  if (val instanceof Date) return "date";
  if (val instanceof RegExp) return "regexp";
  if (val instanceof Map) return "map";
  if (val instanceof Set) return "set";
  return typeof val;
};

/**
 * Check if value is null or undefined
 */
const isEmpty = (val) => {
  if (val === null || val === undefined) return true;
  if (typeof val === "string" || Array.isArray(val)) return val.length === 0;
  if (val instanceof Map || val instanceof Set) return val.size === 0;
  if (typeof val === "object") return Object.keys(val).length === 0;
  return false;
};

/**
 * Check if value is truthy (not empty, null, undefined, false, 0, NaN)
 */
const isTruthy = (val) => {
  return !!val && !isEmpty(val);
};

/**
 * Check various types
 */
const isNull = (val) => val === null;
const isUndefined = (val) => val === undefined;
const isBoolean = (val) => typeof val === "boolean";
const isNumber = (val) => typeof val === "number" && !isNaN(val);
const isString = (val) => typeof val === "string";
const isFunction = (val) => typeof val === "function";
const isObject = (val) => val !== null && typeof val === "object";
const isArray = (val) => Array.isArray(val);
const isDate = (val) => val instanceof Date && !isNaN(val.getTime());
const isRegExp = (val) => val instanceof RegExp;
const isMap = (val) => val instanceof Map;
const isSet = (val) => val instanceof Set;

/**
 * Check if value is a plain object (not array, Date, etc.)
 */
const isPlainObject = (val) => {
  return val !== null && typeof val === "object" && val.constructor === Object;
};

/**
 * Check if value is numeric (including string numbers)
 */
const isNumeric = (val) => {
  return !isNaN(val) && !isNaN(parseFloat(val));
};

/**
 * Check if value is integer
 */
const isInteger = (val) => {
  return Number.isInteger(val);
};

/**
 * Check if value is finite number
 */
const isFinite = (val) => {
  return Number.isFinite(val);
};

module.exports = {
  typeOf,
  isEmpty,
  isTruthy,
  isNull,
  isUndefined,
  isBoolean,
  isNumber,
  isString,
  isFunction,
  isObject,
  isArray,
  isDate,
  isRegExp,
  isMap,
  isSet,
  isPlainObject,
  isNumeric,
  isInteger,
  isFinite,
};
