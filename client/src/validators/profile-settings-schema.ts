import { z } from 'zod';

// form zod validation schema
export const profileSchema = z.object({
  name: z
    .string()
    .min(1, { message: "Name is required" }),
  email: z
    .string()
    .min(1, { message: "Email is required" })
    .email({ message: "Invalid email address" }),
  phone: z
    .string()
    .optional(),
})

// generate form types from zod validation schema
export type ProfileInput = z.infer<typeof profileSchema>;


export const changePasswordSchema = z.object({
  oldPassword: z
    .string()
    .min(1, { message: "Old password is required" })
    .min(6, { message: "Old password should be at least 6 characters" }),
  password: z
    .string()
    .min(1, { message: "New password is required" })
    .min(6, { message: "New password should be at least 6 characters" }),
  confirmPassword: z
    .string()
    .min(1, { message: "Confirm password is required" })
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords didn't match",
  path: ["confirmPassword"], // path of error
});

export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;