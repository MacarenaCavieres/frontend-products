import axios, { isAxiosError } from "axios";
import type { DraftProduct, Product } from "@/types/productType";
import { ProductDetailAPISchema, ProductsAPISchema } from "@/schemas/productSchema";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
});

export async function createProduct(product: DraftProduct) {
    try {
        const { data } = await api.post<string>(`/api/products`, product);
        return data;
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error, { cause: error });
        }
    }
}

export async function getAllProducts() {
    try {
        const { data } = await api.get(`/api/products`);
        const result = ProductsAPISchema.safeParse(data);
        if (result.success) {
            return result.data;
        }
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error, { cause: error });
        }
    }
}

export async function getProduct(id: Product["id"]) {
    try {
        const { data } = await api.get(`/api/products/${id}`);
        const result = ProductDetailAPISchema.safeParse(data);
        if (result.success) {
            return result.data;
        }
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error, { cause: error });
        }
    }
}
