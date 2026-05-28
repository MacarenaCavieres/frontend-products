import api from "@/lib/axios";
import { userSchema } from "@/schemas/AuthSchema";
import type { DraftUser } from "@/types/authType";
import { isAxiosError } from "axios";

export async function registerUser(user: DraftUser) {
    try {
        const { data } = await api.post(`/auth/register`, user);
        console.log(data);
        const result = userSchema.safeParse(data);
        if (result.success) {
            return result.data;
        }
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error, { cause: error });
        }
    }
}
