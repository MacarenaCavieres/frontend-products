import type {
    draftProductSchema,
    productAPISchema,
    productDetailAPISchema,
    productsAPISchema,
} from "@/schemas/productSchema";
import type z from "zod";

export type Products = z.infer<typeof productsAPISchema>;
export type DraftProduct = z.infer<typeof draftProductSchema>;
export type Product = z.infer<typeof productAPISchema>;
export type ProductDetail = z.infer<typeof productDetailAPISchema>;
