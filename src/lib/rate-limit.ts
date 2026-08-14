interface RateLimitRecord {
  count: number;
  resetTime: number;
}

const rateLimitMap = new Map<string, RateLimitRecord>();

/**
 * In-memory rate limiter helper
 * @param key Identifier (e.g. IP + endpoint)
 * @param maxRequests Allowed attempts in window
 * @param windowMs Time window in milliseconds
 */
export function checkRateLimit(key: string, maxRequests: number = 10, windowMs: number = 60 * 1000): { success: boolean; resetInSeconds: number } {
  const now = Date.now();
  const record = rateLimitMap.get(key);

  if (!record || now > record.resetTime) {
    rateLimitMap.set(key, {
      count: 1,
      resetTime: now + windowMs,
    });
    return { success: true, resetInSeconds: Math.ceil(windowMs / 1000) };
  }

  if (record.count >= maxRequests) {
    const resetInSeconds = Math.ceil((record.resetTime - now) / 1000);
    return { success: false, resetInSeconds };
  }

  record.count += 1;
  return { success: true, resetInSeconds: Math.ceil((record.resetTime - now) / 1000) };
}
