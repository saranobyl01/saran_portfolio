import { createServerFn } from "@tanstack/react-start";
import { getRequest, getRequestHeader } from "@tanstack/react-start/server";
import { z } from "zod";
import { DEFAULT_COUNTRY_CODE, validatePhoneNumber } from "@/lib/phone";

const MIN_SUBMIT_MS = 2500;

const singleLine = (max: number, min = 1) =>
  z
    .string()
    .trim()
    .min(min)
    .max(max)
    .transform((value) => value.replace(/[\r\n]+/g, " "));

const contactSchema = z
  .object({
    name: singleLine(80, 2),
    email: z.string().trim().email().max(254),
    countryCode: singleLine(10, 1).default(DEFAULT_COUNTRY_CODE),
    phone: singleLine(30, 0),
    subject: singleLine(120, 3),
    message: z.string().trim().min(10).max(2000),
    company: z.string().max(200).optional().default(""),
    startedAt: z.number().int().finite(),
    turnstileToken: z.string().trim().min(1, "Please complete the verification challenge."),
  })
  .superRefine((data, ctx) => {
    const result = validatePhoneNumber(data.countryCode, data.phone);
    if (!result.valid) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["phone"],
        message: result.message,
      });
    }
  });

export type ContactPayload = z.infer<typeof contactSchema>;

async function verifyTurnstile(token: string, remoteIp?: string): Promise<boolean> {
  const secretKey = process.env["TURNSTILE_SECRET_KEY"];
  if (!secretKey) {
    throw new Error("TURNSTILE_SECRET_KEY is not configured.");
  }

  const body = new URLSearchParams({
    secret: secretKey,
    response: token,
  });
  if (remoteIp) {
    body.set("remoteip", remoteIp);
  }

  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body,
    duplex: "half",
  });

  if (!response.ok) {
    return false;
  }

  const result = (await response.json()) as { success?: boolean };
  return result.success === true;
}

export const sendContactEmail = createServerFn({ method: "POST" })
  .validator(contactSchema)
  .handler(async ({ data }) => {
    const request = getRequest();
    const requestOrigin = new URL(request.url).origin;
    const originHeader = getRequestHeader("origin");
    const allowedOrigin = process.env["ALLOWED_ORIGIN"] || requestOrigin;

    if (process.env["NODE_ENV"] === "production") {
      if (!originHeader || originHeader !== allowedOrigin) {
        throw new Error("Forbidden request origin.");
      }
    }

    // Silent drop for honeypot-caught bots
    if (data.company.trim().length > 0) {
      return { ok: true as const };
    }

    const elapsedMs = Date.now() - data.startedAt;
    if (elapsedMs < MIN_SUBMIT_MS || data.startedAt > Date.now() + 5000) {
      throw new Error("Please wait a moment before submitting the form.");
    }

    const remoteIp =
      getRequestHeader("cf-connecting-ip") ||
      getRequestHeader("x-forwarded-for")?.split(",")[0]?.trim() ||
      getRequestHeader("x-real-ip");

    const verified = await verifyTurnstile(data.turnstileToken, remoteIp);
    if (!verified) {
      throw new Error("Verification failed. Please complete the check and try again.");
    }

    const apiKey = process.env["RESEND_API_KEY"];
    if (!apiKey) {
      throw new Error("RESEND_API_KEY is not configured.");
    }

    const toEmail = process.env["CONTACT_TO_EMAIL"] || "sharankrishna01@gmail.com";
    const fromEmail =
      process.env["RESEND_FROM_EMAIL"] || "Portfolio Contact <onboarding@resend.dev>";

    const phoneResult = validatePhoneNumber(data.countryCode, data.phone);
    const formattedPhone = phoneResult.valid ? phoneResult.formatted : data.phone;

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: data.email,
        subject: `[Portfolio] ${data.subject}`,
        text: `From: ${data.name} <${data.email}>\nPhone: ${formattedPhone || "Not provided"}\n\n${data.message}`,
      }),
      duplex: "half",
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => "");
      throw new Error(`Resend API error (${response.status}): ${errorText}`);
    }

    return { ok: true as const };
  });
