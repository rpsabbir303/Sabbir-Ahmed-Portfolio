function firstForwardedIp(value: string | null): string | null {
  if (!value) return null;
  const first = value.split(",")[0]?.trim();
  return first || null;
}

/**
 * Resolve the client IP without trusting arbitrary forwarded headers.
 * On Vercel, platform-provided forwarding headers are used.
 * Elsewhere, only the direct connection fallback is accepted.
 */
export function getClientIp(request: Request): string {
  if (process.env.VERCEL === "1") {
    const vercelIp = firstForwardedIp(
      request.headers.get("x-vercel-forwarded-for")
    );
    if (vercelIp) return vercelIp;

    const forwarded = firstForwardedIp(request.headers.get("x-forwarded-for"));
    if (forwarded) return forwarded;
  }

  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp && process.env.NODE_ENV !== "production") {
    return realIp;
  }

  return "unknown";
}
