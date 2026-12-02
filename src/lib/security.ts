/**
 * Input Security & Sanitization Helper Utility
 * Provides defense-in-depth protection against SQL injection vectors,
 * control character injection, HTML/XSS injection, and payload overflow.
 */

/**
 * Strips dangerous SQL wildcard characters (%, _), quotes, backslashes,
 * and control characters from user input strings.
 */
export function sanitizeSearchQuery(input: unknown): string {
  if (typeof input !== "string") return "";
  
  return input
    .trim()
    .slice(0, 100) // Restrict query length
    .replace(/[\0\x08\x09\x1a\n\r"'\\\%_]/g, "") // Strip SQL wildcard/escape characters
    .replace(/[<>]/g, ""); // Strip HTML tag characters
}

/**
 * Sanitizes general user text inputs (names, messages, titles) by stripping
 * null bytes, control characters, and HTML tags.
 */
export function sanitizeTextInput(input: unknown, maxLength = 1000): string {
  if (typeof input !== "string") return "";

  return input
    .trim()
    .slice(0, maxLength)
    .replace(/[\0\x08\x09\x1a\r]/g, "") // Strip null bytes & control chars
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/**
 * Validates and sanitizes phone numbers (allowing digits, +, -, (), and spaces only).
 */
export function sanitizePhone(input: unknown): string {
  if (typeof input !== "string") return "";

  return input.trim().replace(/[^0-9+\s()-]/g, "").slice(0, 20);
}
