import { useReducer, type ReactNode } from "react";
import { cartReducer, initialState } from "@/reducers/cart-reducer";
import { CartContext } from "./CartContext";

export const CartProvider = ({ children }: { children: ReactNode }) => {
    const [state, dispatch] = useReducer(cartReducer, initialState);

    return <CartContext.Provider value={{ state, dispatch }}>{children}</CartContext.Provider>;
};
