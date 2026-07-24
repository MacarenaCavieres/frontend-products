import type { ProductDetail } from "@/types/productType";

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
