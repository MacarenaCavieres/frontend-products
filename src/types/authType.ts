import type {
    loginResponseSchema,
    registerSchema,
    resetRequestSchema,
    userSchema,
    userSchemaCollection,
} from "@/schemas/authSchema";
import type z from "zod";

export type User = z.infer<typeof userSchema>;
export type Users = z.infer<typeof userSchemaCollection>;
export type DraftUser = z.infer<typeof registerSchema>;
export type LoginResponse = z.infer<typeof loginResponseSchema>;
export type LoginRequest = Pick<DraftUser, "email" | "password">;
export type ForgotPasswordRequest = Pick<LoginRequest, "email">;
export type ResetPasswordRequest = Pick<DraftUser, "password" | "confirm_password">;
export type ResetPasswordBody = z.infer<typeof resetRequestSchema>;
