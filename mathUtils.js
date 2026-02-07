/**
 * Math utilities for common calculations
 */

/**
 * Calculate average of numbers
 */
const average = (numbers) => {
  if (numbers.length === 0) return 0;
  return numbers.reduce((a, b) => a + b, 0) / numbers.length;
};

/**
 * Calculate sum of numbers
 */
const sum = (numbers) => {
  return numbers.reduce((a, b) => a + b, 0);
};

/**
 * Find minimum value
 */
const min = (...numbers) => {
  return Math.min(...numbers);
};

/**
 * Find maximum value
 */
const max = (...numbers) => {
  return Math.max(...numbers);
};

/**
 * Clamp value between min and max
 */
const clamp = (value, min, max) => {
  return Math.max(min, Math.min(value, max));
};

/**
 * Round to n decimal places
 */
const round = (num, decimals = 0) => {
  return Math.round(num * Math.pow(10, decimals)) / Math.pow(10, decimals);
};

/**
 * Calculate percentage
 */
const percentage = (value, total) => {
  return (value / total) * 100;
};

/**
 * Calculate percentage of value
 */
const percentageOf = (percent, total) => {
  return (percent / 100) * total;
};

/**
 * Check if number is even
 */
const isEven = (num) => {
  return num % 2 === 0;
};

/**
 * Check if number is odd
 */
const isOdd = (num) => {
  return num % 2 !== 0;
};

/**
 * Check if number is prime
 */
const isPrime = (num) => {
  if (num <= 1) return false;
  if (num <= 3) return true;
  if (num % 2 === 0 || num % 3 === 0) return false;
  for (let i = 5; i * i <= num; i += 6) {
    if (num % i === 0 || num % (i + 2) === 0) return false;
  }
  return true;
};

/**
 * Generate random number between min and max
 */
const random = (min = 0, max = 1) => {
  return Math.random() * (max - min) + min;
};

/**
 * Generate random integer between min and max (inclusive)
 */
const randomInt = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

/**
 * Calculate absolute difference
 */
const difference = (a, b) => {
  return Math.abs(a - b);
};

/**
 * Check if two numbers are approximately equal
 */
const approximatelyEqual = (a, b, tolerance = 0.0001) => {
  return Math.abs(a - b) < tolerance;
};

module.exports = {
  average,
  sum,
  min,
  max,
  clamp,
  round,
  percentage,
  percentageOf,
  isEven,
  isOdd,
  isPrime,
  random,
  randomInt,
  difference,
  approximatelyEqual,
};
