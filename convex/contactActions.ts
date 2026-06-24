"use node";

import { action } from "./_generated/server";
import { v } from "convex/values";
import { api } from "./_generated/api";
import { Resend } from "resend";

export const sendContactEmail = action({
  args: {
    name: v.string(),
    email: v.string(),
    message: v.string(),
  },
  handler: async (ctx, args) => {
    // 1. Save to the database by calling the mutation
    await ctx.runMutation(api.contacts.create, {
      name: args.name,
      email: args.email,
      message: args.message,
    });

    // 2. Send the email using Resend
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey || apiKey === "re_placeholder") {
      console.warn("Resend API key is missing or is placeholder. Email was not sent.");
      return { success: true, emailSent: false };
    }

    try {
      const resend = new Resend(apiKey);
      const { data, error } = await resend.emails.send({
        from: "Nomad Culinary Studio <onboarding@resend.dev>",
        to: ["nikhilbendre1996@gmail.com"], // Set target email as specified
        subject: `New Contact Submission from ${args.name}`,
        replyTo: args.email,
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #333; background: #000; color: #fff;">
            <h2 style="border-bottom: 1px solid #333; padding-bottom: 10px; color: #fff;">[ Nomad Culinary Studio — Inquiry ]</h2>
            <p><strong>Name:</strong> ${args.name}</p>
            <p><strong>Email:</strong> ${args.email}</p>
            <p><strong>Message:</strong></p>
            <div style="background: #111; padding: 15px; border: 1px solid #333; border-radius: 0px; white-space: pre-wrap; color: #ccc;">${args.message}</div>
            <hr style="border: none; border-top: 1px solid #333; margin-top: 20px;" />
            <p style="font-size: 11px; color: #666; font-family: monospace;">Nomad Culinary Studio System Dispatch</p>
          </div>
        `,
      });

      if (error) {
        console.error("Resend API error:", error);
        return { success: true, emailSent: false, error: error.message };
      }

      return { success: true, emailSent: true, messageId: data?.id };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : String(err);
      console.error("Failed to send email via Resend:", err);
      return { success: true, emailSent: false, error: errorMessage };
    }
  },
});
