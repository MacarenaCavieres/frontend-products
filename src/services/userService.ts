import api from "@/lib/axios";
import { userSchema, userSchemaCollection } from "@/schemas/authSchema";
import type { User } from "@/types/authType";
import { isAxiosError } from "axios";

export async function getUsers() {
    try {
        const { data } = await api.get(`/auth/users`);
        const result = userSchemaCollection.safeParse(data);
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

export async function assignSupervisor(id: User["id"]) {
    try {
        const { data } = await api.post(`/auth/users/${id}/assign-supervisor`);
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

export async function removeUser(id: User["id"]) {
    try {
        const { data } = await api.delete(`/auth/users/${id}`);

        return data;
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            const errorMessage = error.response.data.message || "Error desconocido en el servidor";
            throw new Error(errorMessage, { cause: error });
        }
    }
}
