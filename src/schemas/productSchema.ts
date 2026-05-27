import z from "zod";

export const ProductAPISchema = z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
    urlImage: z.string(),
    price: z.number(),
    quantity: z.number(),
});

export const ProductDetailAPISchema = z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
    urlImage: z.string(),
    price: z.number(),
    quantity: z.number(),
    brand: z.string(),
    model: z.string(),
    origin: z.string(),
    usefulLife: z.string(),
    createdAt: z.string(),
    updatedAt: z.string(),
});

export const ProductsAPISchema = z.array(ProductAPISchema);

export const DraftProductSchema = ProductAPISchema.omit({
    id: true,
});
