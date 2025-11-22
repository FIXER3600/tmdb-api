import { Request, Response, NextFunction } from 'express';

const hits = new Map<string, { count: number; resetAt: number }>();
export function simpleRateLimit(limit = 100, windowMs = 60000) {
  return (req: Request, res: Response, next: NextFunction) => {
    const key = req.ip;
    const now = Date.now();
    const entry = hits.get(key!) || { count: 0, resetAt: now + windowMs };
    if (now > entry.resetAt) {
      entry.count = 0;
      entry.resetAt = now + windowMs;
    }
    entry.count++;
    hits.set(key!, entry);
    if (entry.count > limit) return res.status(429).json({ error: 'Too many requests' });
    next();
  };
}
