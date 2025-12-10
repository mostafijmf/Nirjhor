import { z } from 'zod';

// form zod validation schema
export const loginSchema = z.object({
  email: z
    .string()
    .min(1, { message: "Email is required" })
    .email({ message: "Invalid email address" }),
  password: z
    .string()
    .min(1, { message: "Password is required" })
    .min(6, { message: "Password should be at least 6 characters" }),
  // .regex(new RegExp(".*[A-Z].*"), {
  //   message: "Password should be at least 1 uppercase",
  // })
  // .regex(new RegExp(".*[a-z].*"), {
  //   message: "Password should be at least 1 lowercase",
  // })
  // .regex(new RegExp(".*\\d.*"), { message: "Password should be at least 1 numerical" }),
  isRemember: z.boolean(),
});

// generate form types from zod validation schema
export type LoginInput = z.infer<typeof loginSchema>;
