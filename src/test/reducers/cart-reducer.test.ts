import { cartReducer } from "@/reducers/cart-reducer";
import { DeliveryOptions } from "@/types/productType";

describe("cart-reducer", () => {
    it("Should add a new product to an empty cart", () => {
        const state = {
            cart: [],
            option: DeliveryOptions.HOME_DELIVERY,
            deliveryAddress: null,
            paymentSummary: null,
        };

        const prod = {
            id: 1,
            name: "Mouse",
            description: "El mejor mouse, el mas liviano de todo el mercado",
            urlImage: "https://www.google.com/",
            price: 45990,
            quantity: 5,
            brand: "Samsung",
            model: "SX50",
            origin: "China",
            usefulLife: "5 años",
            createdAt: "2026-06-10 19:28:00",
            updatedAt: "2026-06-10 19:28:00",
        };

        const action = {
            type: "add-to-cart" as const,
            payload: {
                newItem: prod,
            },
        };

        const result = cartReducer(state, action);

        expect(result.cart.length).toBe(1);
    });
});
