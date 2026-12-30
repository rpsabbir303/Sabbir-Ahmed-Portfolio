import { NextResponse } from "next/server";
import { getClientIp } from "@/lib/contact/get-client-ip";
import { checkSmtpTestRateLimit } from "@/lib/contact/rate-limit";
import { getEmailEnvStatus } from "@/lib/email/nodemailer";
import { sendHardcodedTestEmail } from "@/lib/email/send-contact-email";
import { shouldExposeSmtpDetails } from "@/lib/email/smtp-errors";

export const runtime = "nodejs";

function isSmtpTestEnabled(): boolean {
  if (process.env.NODE_ENV !== "production") return true;
  return process.env.ALLOW_SMTP_TEST === "true";
}

function isAuthorizedSmtpTest(request: Request): boolean {
  const expected = process.env.SMTP_TEST_SECRET?.trim();
  if (!expected) {
    return process.env.NODE_ENV !== "production";
  }

  const provided = request.headers.get("x-smtp-test-secret")?.trim();
  return provided === expected;
}

/**
 * Development/diagnostic route — GET /api/contact/test
 * Disabled in production unless ALLOW_SMTP_TEST=true and SMTP_TEST_SECRET matches.
 */
export async function GET(request: Request) {
  if (!isSmtpTestEnabled() || !isAuthorizedSmtpTest(request)) {
    return NextResponse.json(
      { success: false, message: "Not found." },
      { status: 404 }
    );
  }

  const ip = getClientIp(request);
  const rateLimit = await checkSmtpTestRateLimit(ip);
  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        success: false,
        message: "Too many test requests. Please try again later.",
      },
      {
        status: 429,
        headers: rateLimit.retryAfterSeconds
          ? { "Retry-After": String(rateLimit.retryAfterSeconds) }
          : undefined,
      }
    );
  }

  const result = await sendHardcodedTestEmail();
  const exposeDiagnostics = shouldExposeSmtpDetails();

  if (!result.success) {
    const payload: Record<string, unknown> = {
      success: false,
      message: exposeDiagnostics
        ? result.message
        : "Unable to send message right now. Please try again in a few minutes.",
    };
    if (exposeDiagnostics) {
      payload.code = result.code;
      payload.envStatus = getEmailEnvStatus();
      payload.details = result.details;
    }
    return NextResponse.json(payload, { status: 500 });
  }

  const payload: Record<string, unknown> = {
    success: true,
    message: "Hardcoded test email sent successfully.",
  };
  if (exposeDiagnostics) {
    payload.messageId = result.messageId;
    payload.envStatus = getEmailEnvStatus();
  }
  return NextResponse.json(payload);
}
