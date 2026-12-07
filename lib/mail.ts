import nodemailer, { type Transporter } from "nodemailer";

/**
 * Sends request emails to the MLA's office over SMTP.
 *
 * Settings come from environment variables (see .env.example):
 *   OFFICE_EMAIL   where requests are delivered
 *   SMTP_HOST      e.g. smtp.gmail.com
 *   SMTP_PORT      465 (SSL) or 587 (STARTTLS)
 *   SMTP_USER      the mailbox that sends
 *   SMTP_PASS      its password (for Gmail: an App Password, not the account password)
 *   MAIL_FROM      optional display sender, defaults to SMTP_USER
 */
export type MailConfig = {
  to: string;
  from: string;
  host: string;
  port: number;
  user: string;
  pass: string;
};

export function mailConfig(): MailConfig | null {
  const { OFFICE_EMAIL, SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_FROM } = process.env;
  if (!OFFICE_EMAIL || !SMTP_HOST || !SMTP_USER || !SMTP_PASS) return null;
  return {
    to: OFFICE_EMAIL,
    from: MAIL_FROM || `"Vilavancode MLA website" <${SMTP_USER}>`,
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 465,
    user: SMTP_USER,
    pass: SMTP_PASS,
  };
}

let transporter: Transporter | null = null;

function getTransporter(c: MailConfig) {
  transporter ??= nodemailer.createTransport({
    host: c.host,
    port: c.port,
    secure: c.port === 465,
    auth: { user: c.user, pass: c.pass },
  });
  return transporter;
}

export async function sendMail(c: MailConfig, msg: { subject: string; text: string; html: string }) {
  await getTransporter(c).sendMail({ from: c.from, to: c.to, ...msg });
}

export const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]!);
