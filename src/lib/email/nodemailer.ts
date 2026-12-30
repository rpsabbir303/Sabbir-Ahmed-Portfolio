import nodemailer from "nodemailer";
import type SMTPTransport from "nodemailer/lib/smtp-transport";
import type { Transporter } from "nodemailer";
import { site } from "@/data/site";

export const CONTACT_RECIPIENT = site.email;

const DEFAULT_SMTP_HOST = "smtp.gmail.com";
const DEFAULT_SMTP_PORT = 587;

export type EmailEnvStatus = {
  hasUser: boolean;
  hasPass: boolean;
  userPreview: string | null;
  passLooksLikeAppPassword: boolean;
};

let emailConfigValidated = false;

function readEnv(...keys: string[]): string | undefined {
  for (const key of keys) {
    const value = process.env[key]?.trim();
    if (value) return value;
  }
  return undefined;
}

export function getEmailUser(): string | undefined {
  return readEnv("EMAIL_USER", "SMTP_EMAIL");
}

export function getEmailPass(): string | undefined {
  return readEnv("EMAIL_PASS", "SMTP_PASSWORD");
}

export function getSmtpHost(): string {
  return readEnv("SMTP_HOST") ?? DEFAULT_SMTP_HOST;
}

export function getSmtpPort(): number {
  const raw = readEnv("SMTP_PORT");
  if (!raw) return DEFAULT_SMTP_PORT;

  const port = Number(raw);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("SMTP_PORT must be a valid port number between 1 and 65535.");
  }

  return port;
}

export function assertEmailConfig(): void {
  const missing = getMissingEmailEnvMessage();
  if (missing) {
    throw new Error(missing);
  }

  getSmtpPort();
  emailConfigValidated = true;
}

/** Called once when the Node.js server starts. Missing credentials must not crash the app. */
export function validateEmailConfigOnStartup(): void {
  if (emailConfigValidated) return;

  const missing = getMissingEmailEnvMessage();
  if (missing) {
    const message = `[email][startup] ${missing} Contact form delivery will fail until credentials are configured.`;
    if (process.env.NODE_ENV === "production") {
      console.error(message);
    } else {
      console.warn(message);
    }
    return;
  }

  try {
    getSmtpPort();
  } catch (error) {
    const details = error instanceof Error ? error.message : String(error);
    console.error(`[email][startup] ${details}`);
    return;
  }

  emailConfigValidated = true;
}

export function getEmailEnvStatus(): EmailEnvStatus {
  const user = getEmailUser();
  const pass = getEmailPass();
  const normalizedPass = pass?.replace(/\s/g, "") ?? "";

  return {
    hasUser: Boolean(user),
    hasPass: Boolean(pass),
    userPreview: user ? maskEmail(user) : null,
    passLooksLikeAppPassword: normalizedPass.length === 16,
  };
}

export function getMissingEmailEnvMessage(): string | null {
  const { hasUser, hasPass } = getEmailEnvStatus();
  if (!hasUser && !hasPass) {
    return "EMAIL_USER and EMAIL_PASS are missing. Add them to .env.local (SMTP_EMAIL and SMTP_PASSWORD are also accepted). Use a Google App Password for EMAIL_PASS.";
  }
  if (!hasUser) {
    return "EMAIL_USER is missing. Set EMAIL_USER or SMTP_EMAIL to your Gmail address in .env.local.";
  }
  if (!hasPass) {
    return "EMAIL_PASS is missing. Set EMAIL_PASS or SMTP_PASSWORD to a Google App Password in .env.local.";
  }

  try {
    getSmtpPort();
  } catch (error) {
    return error instanceof Error ? error.message : "SMTP_PORT is invalid.";
  }

  return null;
}

export function createMailTransporter(): Transporter<SMTPTransport.SentMessageInfo> {
  assertEmailConfig();

  const user = getEmailUser()!;
  const pass = getEmailPass()!.replace(/\s/g, "");
  const host = getSmtpHost();
  const port = getSmtpPort();

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    requireTLS: port !== 465,
    auth: {
      user,
      pass,
    },
    tls: {
      minVersion: "TLSv1.2",
    },
  });
}

export function getMailFromAddress(): string {
  const configuredFrom = readEnv("SMTP_FROM");
  if (configuredFrom) return configuredFrom;

  const user = getEmailUser();
  if (!user) return `${site.shortName} <${CONTACT_RECIPIENT}>`;
  return `${site.shortName} <${user}>`;
}

function maskEmail(email: string): string {
  const [local, domain] = email.split("@");
  if (!local || !domain) return "***";
  const visible = local.slice(0, 2);
  return `${visible}***@${domain}`;
}
