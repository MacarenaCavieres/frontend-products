import type {
    deliverySchema,
    draftProductSchema,
    productDetailAPISchema,
    productsAPISchema,
} from "@/schemas/productSchema";
import type z from "zod";

export type Products = z.infer<typeof productsAPISchema>;
export type DraftProduct = z.infer<typeof draftProductSchema>;
export type ProductDetail = z.infer<typeof productDetailAPISchema>;
export type CartItem = ProductDetail & { quantity: number };
export type DeliveryForm = z.infer<typeof deliverySchema>;

export enum deliveryOptions {
    HOME_DELIVERY = "HOME_DELIVERY",
    PICKUP_DELIVERY = "PICKUP_DELIVERY",
}
