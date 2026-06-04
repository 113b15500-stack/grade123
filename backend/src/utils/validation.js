import { httpError } from './httpError.js';

export function requireFields(payload, fields) {
  const missing = fields.filter((field) => payload[field] === undefined || payload[field] === null || payload[field] === '');

  if (missing.length) {
    throw httpError(400, `Missing required fields: ${missing.join(', ')}`);
  }
}
