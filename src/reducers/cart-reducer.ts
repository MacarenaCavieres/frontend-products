import type { CartItem, ProductDetail, Products } from "@/types/productType";

export type CartActions = { type: "add-to-cart"; payload: { newItem: ProductDetail } };

export type CartState = {
    data: Products[];
    cart: CartItem[];
};

const localStorageProduct = (): CartItem[] => {
    const localStorageCart = localStorage.getItem("cart");
    return localStorageCart ? JSON.parse(localStorageCart) : [];
};

export const initialState: CartState = {
    data: [],
    cart: localStorageProduct(),
};

export const cartReducer = (state: CartState = initialState, action: CartActions) => {
    if (action.type === "add-to-cart") {
        const itemExists = state.cart.find((item) => item.id === action.payload.newItem.id);
        // eslint-disable-next-line no-useless-assignment
        let updateCart: CartItem[] = [];
        if (itemExists) {
            updateCart = state.cart.map((item) => {
                if (item.id === action.payload.newItem.id) {
                    return { ...item, quantity: item.quantity + 1 };
                } else {
                    return item;
                }
            });
        } else {
            const newItem: CartItem = { ...action.payload.newItem, quantity: 1 };
            updateCart = [...state.cart, newItem];
        }
        return {
            ...state,
            cart: updateCart,
        };
    }

    return state;
};
