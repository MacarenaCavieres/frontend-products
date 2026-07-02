import type { PaymentResponseAPI } from "@/types/paymentType";
import { DeliveryOptions, type CartItem, type ProductDetail, type Products } from "@/types/productType";

export type CartActions =
    | { type: "add-to-cart"; payload: { newItem: ProductDetail } }
    | { type: "increase-quantity"; payload: { id: ProductDetail["id"] } }
    | { type: "decrease-quantity"; payload: { id: ProductDetail["id"] } }
    | { type: "remove-article"; payload: { id: ProductDetail["id"] } }
    | { type: "set-option-delivery"; payload: { option: DeliveryOptions } }
    | { type: "set-delivery-address"; payload: { address: string; coordinates: [number, number] } | null }
    | { type: "set-payment-summary"; payload: { payment: PaymentResponseAPI } }
    | { type: "empty-cart" }
    | { type: "clear-payment-summary" };

export type CartState = {
    data: Products[];
    cart: CartItem[];
    option: DeliveryOptions;
    deliveryAddress: {
        address: string;
        coordinates: [number, number];
    } | null;
    paymentSummary: PaymentResponseAPI | null;
};

const localStorageProduct = (): CartItem[] => {
    const localStorageCart = localStorage.getItem("cart");
    return localStorageCart ? JSON.parse(localStorageCart) : [];
};

export const initialState: CartState = {
    data: [],
    cart: localStorageProduct(),
    option: DeliveryOptions.PICKUP_DELIVERY,
    deliveryAddress: null,
    paymentSummary: null,
};

const MAX_QUANTITY = 5;
const MIN_QUANTITY = 1;

export const cartReducer = (state: CartState = initialState, action: CartActions) => {
    if (action.type === "add-to-cart") {
        const itemExists = state.cart.find((item) => item.id === action.payload.newItem.id);
        // eslint-disable-next-line no-useless-assignment
        let updateCart: CartItem[] = [];
        if (itemExists) {
            updateCart = state.cart.map((item) => {
                if (item.id === action.payload.newItem.id) {
                    if (item.quantity < MAX_QUANTITY) {
                        return { ...item, quantity: item.quantity + 1 };
                    } else {
                        return item;
                    }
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

    if (action.type === "increase-quantity") {
        const updateCart = state.cart.map((item) => {
            if (item.id === action.payload.id && item.quantity < MAX_QUANTITY) {
                return { ...item, quantity: item.quantity + 1 };
            }
            return item;
        });
        return {
            ...state,
            cart: updateCart,
        };
    }

    if (action.type === "decrease-quantity") {
        const updateCart = state.cart.map((item) => {
            if (item.id === action.payload.id && item.quantity > MIN_QUANTITY) {
                return { ...item, quantity: item.quantity - 1 };
            }
            return item;
        });
        return {
            ...state,
            cart: updateCart,
        };
    }

    if (action.type === "remove-article") {
        return {
            ...state,
            cart: state.cart.filter((item) => item.id !== action.payload.id),
        };
    }

    if (action.type === "set-option-delivery") {
        return {
            ...state,
            option: action.payload.option,
        };
    }

    if (action.type === "set-delivery-address") {
        return {
            ...state,
            deliveryAddress: action.payload ? { ...action.payload } : null,
        };
    }

    if (action.type === "empty-cart") {
        return {
            ...state,
            deliveryAddress: null,
            cart: [],
        };
    }

    if (action.type === "set-payment-summary") {
        return {
            ...state,
            paymentSummary: action.payload.payment,
        };
    }

    if (action.type === "clear-payment-summary") {
        return {
            ...state,
            paymentSummary: null,
        };
    }

    return state;
};
