import z from "zod";

export enum RoleList {
    ROLE_USER = "ROLE_USER",
    ROLE_SUPERVISOR = "ROLE_SUPERVISOR",
    ROLE_ADMIN = "ROLE_ADMIN",
}

export const userSchema = z.object({
    id: z.number(),
    name: z.string(),
    lastname: z.string(),
    email: z.string(),
    roles: z.array(z.enum(Object.values(RoleList) as [string, ...string[]])),
    createdAt: z.iso.datetime(),
    updatedAt: z.iso.datetime(),
});

export const userSchemaCollection = z.array(userSchema);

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
    roles: z.array(z.enum(Object.values(RoleList) as [string, ...string[]])),
});

export const resetRequestSchema = z.object({
    password: z.string(),
    token: z.string(),
});
