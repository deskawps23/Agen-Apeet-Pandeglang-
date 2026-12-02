import { Request, Response, NextFunction } from "express";

const seenKeys = new Map<string, number>();
const TTL_MS = 10 * 60 * 1000;

export function idempotencyMiddleware(req: Request, res: Response, next: NextFunction): void {
  const key = req.header("Idempotency-Key");
  if (!key) {
    next();
    return;
  }

  const now = Date.now();
  for (const [k, expiresAt] of seenKeys.entries()) {
    if (expiresAt <= now) {
      seenKeys.delete(k);
    }
  }

  const scopedKey = `${req.method}:${req.originalUrl}:${key}`;
  const existingExpiry = seenKeys.get(scopedKey);
  if (existingExpiry && existingExpiry > now) {
    res.status(409).json({
      success: false,
      message: "Permintaan duplikat terdeteksi (Idempotency-Key sudah digunakan).",
    });
    return;
  }

  seenKeys.set(scopedKey, now + TTL_MS);
  next();
}
