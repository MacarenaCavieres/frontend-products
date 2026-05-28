import type { registerSchema } from "@/schemas/AuthSchema";
import type { User } from "lucide-react";
import type z from "zod";

export type User = z.infer<typeof User>;
export type DraftUser = z.infer<typeof registerSchema>;
