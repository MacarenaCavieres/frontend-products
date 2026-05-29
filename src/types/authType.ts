import type { loginResponseSchema, registerSchema, userSchema } from "@/schemas/authSchema";
import type z from "zod";

export type User = z.infer<typeof userSchema>;
export type DraftUser = z.infer<typeof registerSchema>;
export type LoginResponse = z.infer<typeof loginResponseSchema>;
export type LoginRequest = Pick<DraftUser, "email" | "password">;
