import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const singleLine = (max: number, min = 1) =>
  z
    .string()
    .trim()
    .min(min)
    .max(max)
    .transform((value) => value.replace(/[\r\n]+/g, " "));

const contactSchema = z.object({
  name: singleLine(80, 2),
  email: z.string().trim().email().max(254),
  subject: singleLine(120, 3),
  message: z.string().trim().min(10).max(2000),
});

export type ContactPayload = z.infer<typeof contactSchema>;

export const sendContactEmail = createServerFn({ method: "POST" })
  .validator(contactSchema)
  .handler(async ({ data }) => {
    const apiKey = process.env["RESEND_API_KEY"];
    if (!apiKey) {
      throw new Error("RESEND_API_KEY is not configured.");
    }

    const toEmail = process.env["CONTACT_TO_EMAIL"] || "sharankrishna01@gmail.com";
    const fromEmail =
      process.env["RESEND_FROM_EMAIL"] || "Portfolio Contact <onboarding@resend.dev>";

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
        text: `From: ${data.name} <${data.email}>\n\n${data.message}`,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => "");
      throw new Error(`Resend API error (${response.status}): ${errorText}`);
    }

    return { ok: true as const };
  });
