import { useMemo, useReducer, type ReactNode } from "react";
import { cartReducer, initialState } from "@/reducers/cart-reducer";
import { CartContext } from "./CartContext";

export const CartProvider = ({ children }: { children: ReactNode }) => {
    const [state, dispatch] = useReducer(cartReducer, initialState);

    const totalProducts = useMemo(
        () => state.cart.reduce((total, item) => total + item.quantity * item.price, 0),
        [state.cart],
    );

    const totalIVA = totalProducts * 0.19;

    const totalDelivery = useMemo(() => (state.deliveryAddress ? 3500 : 0), [state.deliveryAddress]);

    const total = totalProducts + totalIVA + totalDelivery;

    return (
        <CartContext.Provider value={{ state, dispatch, totalProducts, totalIVA, totalDelivery, total }}>
            {children}
        </CartContext.Provider>
    );
};
