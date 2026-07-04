import z from "zod";

export const productSummarySchema = z.object({
    id: z.number(),
    name: z.string(),
    urlImage: z.string(),
    brand: z.string(),
    model: z.string(),
});

export const orderItemsSchema = z.object({
    id: z.number(),
    quantity: z.number(),
    priceAtPurchase: z.number(),
    product: productSummarySchema,
});

export const paymentResponseAPISchema = z.object({
    id: z.number(),
    amount: z.number(),
    address: z.string(),
    createdAt: z.iso.datetime(),
    items: z.array(orderItemsSchema),
});

export const paymentsSchema = z.array(paymentResponseAPISchema.omit({ items: true }));

export const paymentsResponseAPISchema = z.array(paymentResponseAPISchema);

export const productRequestSummarySchema = z.object({
    productId: z.number(),
    quantity: z.number(),
    priceAtPurchase: z.number(),
});

export const paymentRequestSchema = z.object({
    amount: z.number(),
    address: z.string(),
    items: z.array(productRequestSummarySchema),
});
