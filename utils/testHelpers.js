import fs from 'fs';
import path from 'path';

/**
 * Utility helper functions for test data generation and file operations.
 */

/**
 * Generates a unique email address using a timestamp and random string.
 * Useful for user registration specs to avoid account conflicts.
 * @param {string} prefix - Optional prefix for email identification
 * @returns {string} Unique email address
 */
export function generateRandomEmail(prefix = 'autotest') {
  const timestamp = Date.now();
  const randomNum = Math.floor(Math.random() * 10000);
  return `${prefix}_${timestamp}_${randomNum}@testdomain.com`;
}

/**
 * Generates a random integer between min and max (inclusive).
 * @param {number} min 
 * @param {number} max 
 * @returns {number}
 */
export function getRandomNumber(min = 1, max = 100) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Reads and parses a JSON file relative to the project root.
 * @param {string} relativePath - Path relative to root (e.g. 'data/products.json')
 * @returns {any} Parsed JSON data
 */
export function loadJsonData(relativePath) {
  const absolutePath = path.resolve(process.cwd(), relativePath);
  const fileContent = fs.readFileSync(absolutePath, 'utf-8');
  return JSON.parse(fileContent);
}
