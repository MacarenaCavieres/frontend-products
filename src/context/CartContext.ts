import { createContext, type Dispatch } from "react";
import type { CartActions, CartState } from "@/reducers/cart-reducer";

export type CartContextProps = {
    state: CartState;
    dispatch: Dispatch<CartActions>;
    totalProducts: number;
    totalIVA: number;
    totalDelivery: number;
    total: number;
};

export const CartContext = createContext<CartContextProps>(null!);
