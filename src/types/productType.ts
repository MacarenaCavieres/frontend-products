import type { DraftProductSchema, ProductsAPISchema } from "@/schemas/productSchema";
import type z from "zod";

export type Products = z.infer<typeof ProductsAPISchema>;
export type DraftProduct = z.infer<typeof DraftProductSchema>;
