import z from "zod";

// export const productAPISchema = z.object({
//     id: z.number(),
//     name: z.string(),
//     description: z.string(),
//     urlImage: z.string(),
//     price: z.number(),
//     quantity: z.number(),
// });

export const productDetailAPISchema = z.object({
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

export const productsAPISchema = z.array(productDetailAPISchema);

export const draftProductSchema = productDetailAPISchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
});
