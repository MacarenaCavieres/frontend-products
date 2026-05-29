import z from "zod";

enum RoleList {
    USER = "USER",
    SUPERVISOR = "SUPERVISOR",
    ADMIN = "ADMIN",
}

export const userSchema = z.object({
    id: z.number(),
    name: z.string(),
    lastname: z.string(),
    email: z.string(),
    createdAt: z.iso.datetime(),
    updatedAt: z.iso.datetime(),
});

export const registerSchema = z.object({
    name: z.string(),
    lastname: z.string(),
    email: z.string(),
    password: z.string(),
    confirm_password: z.string(),
});

export const loginResponseSchema = z.object({
    name: z.string(),
    lastname: z.string(),
    email: z.string(),
    token: z.string(),
    roles: z.array(z.enum(RoleList)),
});
