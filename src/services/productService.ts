import { isAxiosError } from "axios";
import type { DraftProduct, ProductDetail } from "@/types/productType";
import { productDetailAPISchema, productsAPISchema } from "@/schemas/productSchema";
import api from "@/lib/axios";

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
        const result = productsAPISchema.safeParse(data);
        if (result.success) {
            return result.data;
        }
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error, { cause: error });
        }
    }
}

export async function getProduct(id: ProductDetail["id"]) {
    try {
        const { data } = await api.get(`/api/products/${id}`);
        const result = productDetailAPISchema.safeParse(data);
        if (result.success) {
            return result.data;
        }
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error, { cause: error });
        }
    }
}

export async function updateProduct(product: ProductDetail) {
    try {
        const { data } = await api.put(`/api/products/${product.id}`, product);
        const result = productDetailAPISchema.safeParse(data);
        if (result.success) {
            return result.data;
        }
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error, { cause: error });
        }
    }
}
