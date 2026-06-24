import { createContext, type Dispatch } from "react";
import type { CartActions, CartState } from "@/reducers/cart-reducer";

export type CartContextProps = {
    state: CartState;
    dispatch: Dispatch<CartActions>;
};

export const CartContext = createContext<CartContextProps>(null!);
