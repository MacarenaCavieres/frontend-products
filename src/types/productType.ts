import type {
    DraftProductSchema,
    ProductAPISchema,
    ProductDetailAPISchema,
    ProductsAPISchema,
} from "@/schemas/productSchema";
import type z from "zod";

export type Products = z.infer<typeof ProductsAPISchema>;
export type DraftProduct = z.infer<typeof DraftProductSchema>;
export type Product = z.infer<typeof ProductAPISchema>;
export type ProductDetail = z.infer<typeof ProductDetailAPISchema>;
