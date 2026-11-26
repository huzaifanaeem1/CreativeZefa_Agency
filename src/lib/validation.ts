import { z } from "zod";

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .min(2, { message: "Full name must be at least 2 characters." })
    .max(100, { message: "Full name cannot exceed 100 characters." }),
  email: z
    .string()
    .email({ message: "Please enter a valid email address." }),
  subject: z
    .string()
    .min(3, { message: "Subject must be at least 3 characters." })
    .max(120, { message: "Subject cannot exceed 120 characters." }),
  message: z
    .string()
    .min(10, { message: "Message must be at least 10 characters." })
    .max(2000, { message: "Message cannot exceed 2000 characters." }),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

export const quoteRequestSchema = z.object({
  fullName: z
    .string()
    .min(2, { message: "Full name must be at least 2 characters." })
    .max(100, { message: "Full name cannot exceed 100 characters." }),
  businessName: z
    .string()
    .optional(),
  email: z
    .string()
    .email({ message: "Please enter a valid business email." }),
  country: z
    .string()
    .min(2, { message: "Please enter your country." }),
  requiredService: z
    .string()
    .min(1, { message: "Please select a required service." }),
  projectBudget: z
    .string()
    .min(1, { message: "Please select an approximate project budget." }),
  projectDetails: z
    .string()
    .min(15, { message: "Please provide at least 15 characters describing your project." }),
});

export type QuoteRequestData = z.infer<typeof quoteRequestSchema>;
