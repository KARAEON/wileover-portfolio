import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.email("Please enter a valid email address."),
  subject: z.string().trim().min(3, "Please add a service or short subject."),
  message: z
    .string()
    .trim()
    .min(20, "Please share a bit more detail in your message.")
    .max(2000, "Please keep your message under 2000 characters."),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
