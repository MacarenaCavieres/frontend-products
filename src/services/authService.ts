import api from "@/lib/axios";
import { loginResponseSchema, userSchema } from "@/schemas/authSchema";
import type { DraftUser, ForgotPasswordRequest, LoginRequest, ResetPasswordBody } from "@/types/authType";
import { isAxiosError } from "axios";

export async function registerUser(user: DraftUser) {
    try {
        const { data } = await api.post(`/auth/register`, user);
        const result = userSchema.safeParse(data);
        if (result.success) {
            return result.data;
        }
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            const errorMessage = error.response.data.message || "Error desconocido en el servidor";
            throw new Error(errorMessage, { cause: error });
        }
    }
}

export async function loginUser(formData: LoginRequest) {
    try {
        const { data } = await api.post(`/auth/login`, formData);
        const result = loginResponseSchema.safeParse(data);
        if (result.success) {
            localStorage.setItem("auth_token", result.data.token);
            localStorage.setItem("username", `${result.data.name} ${result.data.lastname}`);
            localStorage.setItem("user_email", result.data.email);
            localStorage.setItem("user_roles", JSON.stringify(result.data.roles));
            return result.data;
        }
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            const errorMessage = error.response.data.message || "Error desconocido en el servidor";
            throw new Error(errorMessage, { cause: error });
        }
    }
}

export async function getUser() {
    try {
        const { data } = await api.get(`/auth/user`);
        const result = userSchema.safeParse(data);
        if (result.success) {
            return result.data;
        }
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            const errorMessage = error.response.data.message || "Error desconocido en el servidor";
            throw new Error(errorMessage, { cause: error });
        }
    }
}

export async function forgotPassword(formData: ForgotPasswordRequest) {
    try {
        await api.post(`/auth/forgot-password`, formData);
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            const errorMessage = error.response.data.message || "Error desconocido en el servidor";
            throw new Error(errorMessage, { cause: error });
        }
    }
}

export async function resetPassword(formData: ResetPasswordBody) {
    try {
        const { data } = await api.post(`/auth/reset-password`, formData);
        return data;
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            const errorMessage = error.response.data.message || "Error desconocido en el servidor";
            throw new Error(errorMessage, { cause: error });
        }
    }
}
