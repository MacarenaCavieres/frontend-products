import { RoleList } from "@/schemas/authSchema";
import type { User } from "@/types/authType";
import type { PaymentResponseAPI } from "@/types/paymentType";
import type { CartItem, DraftProduct, ProductDetail } from "@/types/productType";

export const buildProdCartItem = (): CartItem => {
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

export const buildProdCartItem2 = (): CartItem => {
    const prod = {
        id: 534,
        name: "Teclado",
        description: "El mejor teclado, el mas cremoso del mercado",
        urlImage: "https://www.github.com/",
        price: 75990,
        stock: 5,
        brand: "Red dragon",
        model: "TYU60",
        origin: "Vietnam",
        usefulLife: "3 años",
        createdAt: "2026-06-10 19:28:00",
        updatedAt: "2026-06-10 19:28:00",
        quantity: 1,
    };
    return prod;
};

export const buildProduct = (): ProductDetail => {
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
    };

    return prod;
};

export const buildProdSec = (): ProductDetail => {
    const prod = {
        id: 20,
        name: "Teclado",
        description: "El mejor teclado, el mas cremoso del mercado",
        urlImage: "https://www.github.com/",
        price: 75990,
        stock: 5,
        brand: "Red dragon",
        model: "TYU60",
        origin: "Vietnam",
        usefulLife: "3 años",
        createdAt: "2026-06-10 19:28:00",
        updatedAt: "2026-06-10 19:28:00",
    };

    return prod;
};

export const buildDraftProduct = (): DraftProduct => {
    const prod = {
        name: "Teclado Mecánico",
        description: "Teclado RGB Switch Blue",
        urlImage: "https://example.com/teclado.jpg",
        price: 15000,
        stock: 10,
        brand: "Keychron",
        model: "K2",
        origin: "China",
        usefulLife: "5 años",
    };

    return prod;
};

export const buildUser = (): User => {
    const user = {
        id: 50,
        name: "Karina",
        lastname: "Cepeda",
        email: "kari@mail.com",
        roles: [RoleList.ROLE_USER],
        createdAt: "2026-06-10T19:28:00.000Z",
        updatedAt: "2026-06-10T19:28:00.000Z",
    };

    return user;
};

export const buildUserSec = (): User => {
    const user = {
        id: 83,
        name: "Alexandra",
        lastname: "Kruz",
        email: "lexa@mail.com",
        roles: [RoleList.ROLE_USER, RoleList.ROLE_ADMIN],
        createdAt: "2026-06-10 19:58:00",
        updatedAt: "2026-06-10 19:58:00",
    };

    return user;
};

export const buildPayment = (): PaymentResponseAPI => {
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
