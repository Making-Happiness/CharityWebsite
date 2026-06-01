import { z } from "zod";

export const donationSchema = z.object({
  email: z.string().email("Enter a valid email for your private receipt."),
  display_name: z.string().max(80, "Please use 80 characters or fewer.").optional(),
  amount: z.coerce.number().min(1, "Donation amount must be at least 1."),
  currency: z.enum(["USD", "PHP", "EUR", "GBP"]),
  provider: z.enum(["gcash", "maya", "bpi", "bdo", "unionbank", "qr", "bank", "stripe", "paypal"]),
  anonymous: z.boolean().optional(),
  recurring: z.boolean().optional()
});

export const volunteerSchema = z.object({
  first_name: z.string().min(2, "Tell us your first name."),
  email: z.string().email("Enter a valid email so the team can reply."),
  skills: z.string().min(10, "Share a few relevant skills or interests."),
  availability: z.string().min(5, "Add the days or times you are generally available."),
  create_account: z.boolean().optional(),
  password: z.string().optional()
}).refine((data) => !data.create_account || (data.password && data.password.length >= 10), {
  message: "Use at least 10 characters for the volunteer account password.",
  path: ["password"]
});
