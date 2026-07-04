import type {
    paymentRequestSchema,
    paymentResponseAPISchema,
    paymentsSchema,
    productRequestSummarySchema,
} from "@/schemas/paymentSchema";
import type z from "zod";

export type PaymentForm = {
    cardNumber: string;
    cardName: string;
    expiryDate: string;
    cvv: string;
};

export type PaymentRequestAPI = z.infer<typeof paymentRequestSchema>;
export type PaymentResponseAPI = z.infer<typeof paymentResponseAPISchema>;
export type ProductRequestSummary = z.infer<typeof productRequestSummarySchema>;
export type Payments = z.infer<typeof paymentsSchema>;
