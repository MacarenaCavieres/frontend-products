import z from "zod";

export const ProductAPISchema = z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
    urlImage: z.string(),
    price: z.number(),
    quantity: z.number(),
});

export const ProductsAPISchema = z.array(ProductAPISchema);

export const DraftProductSchema = ProductAPISchema.omit({
    id: true,
});
