import api from "@/lib/axios";
import { userSchemaCollection } from "@/schemas/authSchema";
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
            throw new Error(error.response.data.error, { cause: error });
        }
    }
}
