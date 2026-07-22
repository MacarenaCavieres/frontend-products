import { cartReducer, type CartActions, type CartState } from "@/reducers/cart-reducer";
import type { PaymentResponseAPI } from "@/types/paymentType";
import { DeliveryOptions, type CartItem } from "@/types/productType";

describe("cart-reducer", () => {
    describe("add-to-cart", () => {
        it("Should add a new product to an empty cart", () => {
            const state = {
                cart: [],
                option: DeliveryOptions.HOME_DELIVERY,
                deliveryAddress: null,
                paymentSummary: null,
            };

            const action: CartActions = {
                type: "add-to-cart" as const,
                payload: {
                    newItem: buildProd(),
                },
            };

            const result = cartReducer(state, action);

            expect(result.cart.length).toBe(1);
            expect(result.cart[0].name).toBe("Mouse");
        });

        it("Should increase quantity when product already exists", () => {
            const state = {
                cart: [buildProd()],
                option: DeliveryOptions.HOME_DELIVERY,
                deliveryAddress: null,
                paymentSummary: null,
            };

            const action: CartActions = {
                type: "add-to-cart" as const,
                payload: {
                    newItem: buildProd(),
                },
            };

            const result = cartReducer(state, action);

            expect(result.cart.length).toBe(1);
            expect(result.cart[0].quantity).toBe(2);
        });

        it("Should not increase quantity above MAX_QUANTITY", () => {
            const prod = buildProd();
            prod.quantity = 5;
            const state = {
                cart: [prod],
                option: DeliveryOptions.HOME_DELIVERY,
                deliveryAddress: null,
                paymentSummary: null,
            };

            const action: CartActions = {
                type: "add-to-cart" as const,
                payload: {
                    newItem: buildProd(),
                },
            };

            const result = cartReducer(state, action);

            expect(result.cart.length).toBe(1);
            expect(result.cart[0].quantity).toBe(5);
        });
    });

    describe("increase-quantity", () => {
        it("Should increase quantity by one", () => {
            const prod = buildProd();
            prod.quantity = 2;
            const state = {
                cart: [prod],
                option: DeliveryOptions.HOME_DELIVERY,
                deliveryAddress: null,
                paymentSummary: null,
            };

            const action: CartActions = {
                type: "increase-quantity" as const,
                payload: {
                    id: 1,
                },
            };

            const result = cartReducer(state, action);

            expect(result.cart.length).toBe(1);
            expect(result.cart[0].quantity).toBe(3);
        });

        it("Should not increase quantity when maximum is reached", () => {
            const prod = buildProd();
            prod.quantity = 5;
            const state = {
                cart: [prod],
                option: DeliveryOptions.HOME_DELIVERY,
                deliveryAddress: null,
                paymentSummary: null,
            };

            const action: CartActions = {
                type: "increase-quantity" as const,
                payload: {
                    id: 1,
                },
            };

            const result = cartReducer(state, action);

            expect(result.cart.length).toBe(1);
            expect(result.cart[0].quantity).toBe(5);
        });
    });

    describe("decrease-quantity", () => {
        it("Should decrease quantity by one", () => {
            const prod = buildProd();
            prod.quantity = 3;
            const state = {
                cart: [prod],
                option: DeliveryOptions.HOME_DELIVERY,
                deliveryAddress: null,
                paymentSummary: null,
            };

            const action: CartActions = {
                type: "decrease-quantity" as const,
                payload: {
                    id: 1,
                },
            };

            const result = cartReducer(state, action);

            expect(result.cart.length).toBe(1);
            expect(result.cart[0].quantity).toBe(2);
        });

        it("Should not decrease quantity below minimum", () => {
            const state = {
                cart: [buildProd()],
                option: DeliveryOptions.HOME_DELIVERY,
                deliveryAddress: null,
                paymentSummary: null,
            };

            const action: CartActions = {
                type: "decrease-quantity" as const,
                payload: {
                    id: 1,
                },
            };

            const result = cartReducer(state, action);

            expect(result.cart.length).toBe(1);
            expect(result.cart[0].quantity).toBe(1);
        });
    });

    describe("remove-article", () => {
        it("Should remove the selected product", () => {
            const prod = buildProd();
            prod.id = 2;
            const prod2 = buildProd();
            prod2.id = 3;

            const state = {
                cart: [buildProd(), prod, prod2],
                option: DeliveryOptions.HOME_DELIVERY,
                deliveryAddress: null,
                paymentSummary: null,
            };

            const action: CartActions = {
                type: "remove-article" as const,
                payload: {
                    id: 1,
                },
            };

            const result = cartReducer(state, action);

            expect(result.cart.length).toBe(2);
            expect(result.cart).not.toContainEqual({
                id: 1,
                name: "Mouse",
                description: "El mejor mouse, el mas liviano de todo el mercado",
                urlImage: "https://www.google.com/",
                price: 45990,
                stock: 5,
                brand: "Samsung",
                model: "SX50",
                origin: "China",
                usefulLife: "5 años",
                createdAt: "2026-06-10 19:28:00",
                updatedAt: "2026-06-10 19:28:00",
                quantity: 1,
            });
        });

        it("Should not modify cart when product does not exist", () => {
            const prod = buildProd();
            prod.id = 2;
            const prod2 = buildProd();
            prod2.id = 3;

            const state = {
                cart: [buildProd(), prod, prod2],
                option: DeliveryOptions.HOME_DELIVERY,
                deliveryAddress: null,
                paymentSummary: null,
            };

            const action: CartActions = {
                type: "remove-article" as const,
                payload: {
                    id: 5,
                },
            };

            const result = cartReducer(state, action);

            expect(result.cart.length).toBe(3);
        });
    });

    describe("set-option-delivery", () => {
        it("Should change delivery option", () => {
            const state = {
                cart: [buildProd()],
                option: DeliveryOptions.HOME_DELIVERY,
                deliveryAddress: null,
                paymentSummary: null,
            };

            const action: CartActions = {
                type: "set-option-delivery" as const,
                payload: {
                    option: DeliveryOptions.PICKUP_DELIVERY,
                },
            };

            const result = cartReducer(state, action);

            expect(result.option).toBe("PICKUP_DELIVERY");
        });
    });

    describe("set-delivery-address", () => {
        it("Should store delivery address", () => {
            const state = {
                cart: [buildProd()],
                option: DeliveryOptions.HOME_DELIVERY,
                deliveryAddress: null,
                paymentSummary: null,
            };

            const action: CartActions = {
                type: "set-delivery-address" as const,
                payload: {
                    address: "Providencia 123",
                    coordinates: [17463, 4372864],
                },
            };

            const result = cartReducer(state, action);

            expect(result.deliveryAddress?.address).toBe("Providencia 123");
            expect(result.deliveryAddress?.coordinates[0]).toBe(17463);
            expect(result.deliveryAddress?.coordinates[1]).toBe(4372864);
        });

        it("Should clear delivery address when payload is null", () => {
            const state: CartState = {
                cart: [buildProd()],
                option: DeliveryOptions.HOME_DELIVERY,
                deliveryAddress: {
                    address: "Providencia 123",
                    coordinates: [123712, 23874] as const,
                },
                paymentSummary: null,
            };

            const action: CartActions = {
                type: "set-delivery-address" as const,
                payload: null,
            };

            const result = cartReducer(state, action);

            expect(result.deliveryAddress).toBe(null);
        });
    });

    describe("empty-cart", () => {
        it("Should empty the cart", () => {
            const state = {
                cart: [buildProd()],
                option: DeliveryOptions.HOME_DELIVERY,
                deliveryAddress: null,
                paymentSummary: null,
            };

            const action: CartActions = {
                type: "empty-cart" as const,
            };

            const result = cartReducer(state, action);

            expect(result.cart.length).toBe(0);
            expect(result.cart).not.toContainEqual({
                id: 1,
                name: "Mouse",
                description: "El mejor mouse, el mas liviano de todo el mercado",
                urlImage: "https://www.google.com/",
                price: 45990,
                stock: 5,
                brand: "Samsung",
                model: "SX50",
                origin: "China",
                usefulLife: "5 años",
                createdAt: "2026-06-10 19:28:00",
                updatedAt: "2026-06-10 19:28:00",
                quantity: 1,
            });
        });

        it("Should clear delivery address", () => {
            const state: CartState = {
                cart: [buildProd()],
                option: DeliveryOptions.HOME_DELIVERY,
                deliveryAddress: {
                    address: "Providencia 123",
                    coordinates: [123712, 23874] as const,
                },
                paymentSummary: null,
            };

            const action: CartActions = {
                type: "empty-cart" as const,
            };

            const result = cartReducer(state, action);

            expect(result.deliveryAddress).toBe(null);
        });
    });

    describe("set-payment-summary", () => {
        it("Should store payment summary", () => {
            const state = {
                cart: [buildProd()],
                option: DeliveryOptions.HOME_DELIVERY,
                deliveryAddress: null,
                paymentSummary: null,
            };

            const action: CartActions = {
                type: "set-payment-summary" as const,
                payload: {
                    payment: buildPayment(),
                },
            };

            const result = cartReducer(state, action);

            expect(result.paymentSummary).toEqual({
                id: 1,
                amount: 18897,
                address: "Alameda 12",
                createdAt: "2026-07-22T22:19:00.000Z",
                items: [
                    {
                        id: 1,
                        quantity: 1,
                        priceAtPurchase: 18897,
                        product: {
                            id: 2,
                            name: "Mouse",
                            urlImage: "https://www.google.com/",
                            brand: "Samsung",
                            model: "YSZXFCDS345",
                        },
                    },
                ],
            });
        });
    });
    describe("clear-payment-summary", () => {
        it("Should store payment summary", () => {
            const state = {
                cart: [buildProd()],
                option: DeliveryOptions.HOME_DELIVERY,
                deliveryAddress: null,
                paymentSummary: buildPayment(),
            };

            const action: CartActions = {
                type: "clear-payment-summary" as const,
            };

            const result = cartReducer(state, action);

            expect(result.paymentSummary).toBeNull();
        });
    });

    const buildProd = (): CartItem => {
        const prod = {
            id: 1,
            name: "Mouse",
            description: "El mejor mouse, el mas liviano de todo el mercado",
            urlImage: "https://www.google.com/",
            price: 45990,
            stock: 5,
            brand: "Samsung",
            model: "SX50",
            origin: "China",
            usefulLife: "5 años",
            createdAt: "2026-06-10 19:28:00",
            updatedAt: "2026-06-10 19:28:00",
            quantity: 1,
        };
        return prod;
    };

    const buildPayment = (): PaymentResponseAPI => {
        const payment = {
            id: 1,
            amount: 18897,
            address: "Alameda 12",
            createdAt: "2026-07-22T22:19:00.000Z",
            items: [
                {
                    id: 1,
                    quantity: 1,
                    priceAtPurchase: 18897,
                    product: {
                        id: 2,
                        name: "Mouse",
                        urlImage: "https://www.google.com/",
                        brand: "Samsung",
                        model: "YSZXFCDS345",
                    },
                },
            ],
        };
        return payment;
    };
});
