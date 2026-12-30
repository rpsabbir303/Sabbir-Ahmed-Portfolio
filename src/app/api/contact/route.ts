import { NextResponse } from "next/server";
import { getClientIp } from "@/lib/contact/get-client-ip";
import { formatPhoneE164, getCountryNameFromPhone } from "@/lib/contact/phone";
import { checkContactRateLimit } from "@/lib/contact/rate-limit";
import { sanitizeContactPayload } from "@/lib/contact/sanitize";
import { validateContactRequestBody } from "@/lib/contact/validate-contact-request";
import { sendContactEmail } from "@/lib/email/send-contact-email";
import { formatSmtpFailureForClient } from "@/lib/email/smtp-errors";

export const runtime = "nodejs";

const PUBLIC_SERVER_ERROR_MESSAGE =
  "Unable to send message right now. Please try again in a few minutes.";
const PUBLIC_RATE_LIMIT_MESSAGE =
  "Too many submissions. Please try again later.";

function publicErrorResponse(message: string, status: number, headers?: HeadersInit) {
  return NextResponse.json(
    {
      success: false,
      message,
    },
    { status, headers }
  );
}

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);

    const rateLimit = await checkContactRateLimit(ip);

    if (!rateLimit.allowed) {
      const reason = `Too many submissions from this IP. Retry after ${rateLimit.retryAfterSeconds ?? 3600} seconds.`;
      console.error("CONTACT FORM REJECTION:", reason);
      return publicErrorResponse(
        PUBLIC_RATE_LIMIT_MESSAGE,
        429,
        rateLimit.retryAfterSeconds
          ? { "Retry-After": String(rateLimit.retryAfterSeconds) }
          : undefined
      );
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      console.error("CONTACT FORM REJECTION: Request body was not valid JSON.");
      return publicErrorResponse("Please check your details and try again.", 400);
    }

    const validation = validateContactRequestBody(body, {
      rateLimitPassed: true,
    });

    if (!validation.ok) {
      return publicErrorResponse(validation.message, 400);
    }

    const sanitized = sanitizeContactPayload(validation.data);
    const phoneE164 = formatPhoneE164(sanitized.phone) ?? sanitized.phone;
    const country = getCountryNameFromPhone(phoneE164);

    const browser = request.headers.get("user-agent") ?? "Unknown";
    const now = new Date();
    const date = new Intl.DateTimeFormat("en-US", {
      dateStyle: "full",
      timeZone: "Asia/Dhaka",
    }).format(now);
    const time = new Intl.DateTimeFormat("en-US", {
      timeStyle: "long",
      timeZone: "Asia/Dhaka",
    }).format(now);

    const emailResult = await sendContactEmail({
      ...sanitized,
      phone: phoneE164,
      country,
      date,
      time,
      ip,
      browser,
    });

    if (!emailResult.success) {
      const formatted = formatSmtpFailureForClient(emailResult);
      console.error("CONTACT FORM REJECTION:", formatted.reason);
      console.error("[contact][smtp] Details:", emailResult.details);
      if (emailResult.code === "EMAIL_ENV_MISSING") {
        console.error(
          "[contact][smtp] Create .env.local with EMAIL_USER and EMAIL_PASS (Google App Password). SMTP_EMAIL and SMTP_PASSWORD are also accepted."
        );
      }
      return publicErrorResponse(formatted.message, 500);
    }

    return NextResponse.json({
      success: true,
      message: "Message sent successfully.",
      messageId: emailResult.messageId,
    });
  } catch (error) {
    const details =
      error instanceof Error ? `${error.name}: ${error.message}` : String(error);
    const stack = error instanceof Error ? error.stack : undefined;
    console.error("CONTACT FORM REJECTION:", details);
    console.error("[contact][api] Stack trace:", stack ?? "No stack available");
    console.error("[contact][api] Unhandled error object:", error);

    return publicErrorResponse(PUBLIC_SERVER_ERROR_MESSAGE, 500);
  }
}
