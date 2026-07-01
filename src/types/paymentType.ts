import type { paymentRequestSchema, productRequestSummarySchema } from "@/schemas/paymentSchema";
import type z from "zod";

export type PaymentForm = {
    cardNumber: string;
    cardName: string;
    expiryDate: string;
    cvv: string;
};

export type PaymentRequestAPI = z.infer<typeof paymentRequestSchema>;
export type ProductRequestSummary = z.infer<typeof productRequestSummarySchema>;
