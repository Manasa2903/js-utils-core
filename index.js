/**
 * JS Utils - A clean utility library
 * Inspired by lodash and radash with modern, functional approach
 */

const arrayUtils = require("./arrayUtils");
const objectUtils = require("./objectUtils");
const stringUtils = require("./stringUtils");
const typeUtils = require("./typeUtils");
const mathUtils = require("./mathUtils");

module.exports = {
  // Array utilities
  ...arrayUtils,

  // Object utilities
  ...objectUtils,

  // String utilities
  ...stringUtils,

  // Type utilities
  ...typeUtils,

  // Math utilities
  ...mathUtils,
};
