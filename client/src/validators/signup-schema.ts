import { z } from 'zod';

// form zod validation schema
export const signupSchema = z.object({
  name: z
    .string()
    .min(1, { message: "Name is required" }),
  email: z
    .string()
    .min(1, { message: "Email is required" })
    .email({ message: "Invalid email address" }),
  phone: z
    .string()
    .optional(), //.min(1, { message: "Phone number is required" }),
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
  confirmPassword: z
    .string()
    .min(1, { message: "Confirm password is required" })
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords didn't match",
  path: ["confirmPassword"], // path of error
});

// generate form types from zod validation schema
export type SignupInput = z.infer<typeof signupSchema>;
