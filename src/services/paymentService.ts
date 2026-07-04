import api from "@/lib/axios";
import { paymentResponseAPISchema, paymentsSchema } from "@/schemas/paymentSchema";
import type { PaymentRequestAPI } from "@/types/paymentType";
import { isAxiosError } from "axios";

export async function createPayment(payment: PaymentRequestAPI) {
    try {
        const { data } = await api.post(`/api/payments`, payment);
        const result = paymentResponseAPISchema.safeParse(data);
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

export async function getAllPayments() {
    try {
        const { data } = await api.get(`/api/payments`);
        const result = paymentsSchema.safeParse(data);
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

export async function getPaymentDetail(id: string) {
    try {
        const { data } = await api.get(`/api/payments/${id}`);
        const result = paymentResponseAPISchema.safeParse(data);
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
