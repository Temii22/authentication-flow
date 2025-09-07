import * as z from "zod";

export const signupSchema = z
  .object({
    firstName: z
      .string()
      .trim()
      .min(3, {
        message: "First name must be at least 3 characters",
      })
      .nonempty({
        message: "First name is required",
      }),
    lastName: z
      .string()
      .trim()
      .min(3, {
        message: "Last name must be at least 3 characters",
      })
      .nonempty({
        message: "Last name is required",
      }),
    email: z
      .string()
      .trim()
      .regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{3,}$/, {
        message: "Please enter a valid email address",
      })
      .nonempty({
        message: "Email is required",
      }),
    phone: z
      .string()
      .trim()
      .regex(/^0[789][01]\d{8}$/, {
        message: "Please enter a valid phone number",
      })
      .nonempty({
        message: "Phone number is required",
      }),
    password: z
      .string()
      .trim()
      .min(7, { message: "Password must be at least 7 characters long" })
      .regex(/[A-Z]/, { message: "Password must contain an uppercase letter" })
      .regex(/[a-z]/, { message: "Password must contain a lowercase letter" })
      .regex(/[0-9]/, { message: "Password must contain a number" })
      .regex(/[!@#$%^&*]/, {
        message: "Password must contain a special character",
      })
      .nonempty({ message: "Password is required" }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type SignUpFormData = z.infer<typeof signupSchema>;

export const forgotPasswordMailSchema = z.object({
  email: z
    .string()
    .trim()
    .regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{3,}$/, {
      message: "Invalid email address",
    })
    .nonempty({
      message: "Email is required",
    }),
});

export type ForgotPasswordMailData = z.infer<typeof forgotPasswordMailSchema>;

export const confirmPasswordSchema = z
  .object({
    password: z
      .string()
      .trim()
      .min(7, { message: "Password must be at least 7 characters long" })
      .regex(/[A-Z]/, { message: "Password must contain an uppercase letter" })
      .regex(/[a-z]/, { message: "Password must contain a lowercase letter" })
      .regex(/[0-9]/, { message: "Password must contain a number" })
      .regex(/[!@#$%^&*]/, {
        message: "Password must contain a special character",
      })
      .nonempty({ message: "Password is required" }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type confirmPasswordFormData = z.infer<typeof confirmPasswordSchema>;

export const resetPasswordFormSchema = z
  .object({
    password: z
      .string()
      .trim()
      .min(7, { message: "Password must be at least 7 characters long" })
      .regex(/[A-Z]/, { message: "Password must contain an uppercase letter" })
      .regex(/[a-z]/, { message: "Password must contain a lowercase letter" })
      .regex(/[0-9]/, { message: "Password must contain a number" })
      .regex(/[!@#$%^&*]/, {
        message: "Password must contain a special character",
      })
      .nonempty({ message: "Password is required" }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type resetPasswordFormData = z.infer<typeof resetPasswordFormSchema>;

export type User = {
  email: string;
  password: string;
};

export type UserResponse = {
  users: User[];
};
