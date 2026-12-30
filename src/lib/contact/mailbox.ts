import { z } from "zod";

const UNSAFE_MAILBOX_CHARS = /[\r\n\0,;<>"]/;

/** True when the value is a single mailbox address safe to use in SMTP headers. */
export function isSafeMailbox(email: string): boolean {
  const trimmed = email.trim();
  if (!trimmed || trimmed.length > 254) return false;
  if (UNSAFE_MAILBOX_CHARS.test(trimmed)) return false;
  if (trimmed.includes(" ") || trimmed.split("@").length !== 2) return false;
  return z.string().email().safeParse(trimmed).success;
}
