import { describe, it, expect, vi, beforeEach } from "vitest";
import api from "@/lib/axios";
import { createProduct, getAllProducts, getProduct, updateProduct } from "@/services/productService";
import type { DraftProduct, ProductDetail } from "@/types/productType";
import { buildDraftProduct, buildProduct } from "../helpers/helper";

// Mock de Axios
vi.mock("@/lib/axios", () => ({
    default: {
        post: vi.fn(),
        get: vi.fn(),
        put: vi.fn(),
    },
}));

describe("Product Service", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    const mockDraftProduct: DraftProduct = buildDraftProduct();

    // Mock de respuesta para productDetailAPISchema
    const mockProductDetail: ProductDetail = buildProduct();

    describe("createProduct", () => {
        it("should successfully create a product and return success message/id string", async () => {
            const mockResponse = "Producto creado correctamente";
            vi.mocked(api.post).mockResolvedValueOnce({ data: mockResponse });

            const result = await createProduct(mockDraftProduct);

            expect(api.post).toHaveBeenCalledWith("/api/products", mockDraftProduct);
            expect(result).toBe(mockResponse);
        });

        it("should throw custom error message on Axios error response", async () => {
            const axiosError = {
                isAxiosError: true,
                response: {
                    data: { message: "Error al crear el producto" },
                },
            };

            vi.mocked(api.post).mockRejectedValueOnce(axiosError);

            await expect(createProduct(mockDraftProduct)).rejects.toThrow("Error al crear el producto");
        });

        it("should throw fallback error message if server error has no message", async () => {
            const axiosError = {
                isAxiosError: true,
                response: {
                    data: {},
                },
            };

            vi.mocked(api.post).mockRejectedValueOnce(axiosError);

            await expect(createProduct(mockDraftProduct)).rejects.toThrow("Error desconocido en el servidor");
        });
    });

    describe("getAllProducts", () => {
        it("should return a list of products when response matches productsAPISchema", async () => {
            const mockProductsList = [mockProductDetail];
            vi.mocked(api.get).mockResolvedValueOnce({ data: mockProductsList });

            const result = await getAllProducts();

            expect(api.get).toHaveBeenCalledWith("/api/products");
            expect(result).toEqual(mockProductsList);
        });

        it("should throw custom error message on Axios error response", async () => {
            const axiosError = {
                isAxiosError: true,
                response: {
                    data: { message: "Error al obtener la lista de productos" },
                },
            };

            vi.mocked(api.get).mockRejectedValueOnce(axiosError);

            await expect(getAllProducts()).rejects.toThrow("Error al obtener la lista de productos");
        });
    });

    describe("getProduct", () => {
        it("should return product details for a given ID", async () => {
            const productId = 1;
            vi.mocked(api.get).mockResolvedValueOnce({ data: mockProductDetail });

            const result = await getProduct(productId);

            expect(api.get).toHaveBeenCalledWith(`/api/products/${productId}`);
            expect(result).toEqual(mockProductDetail);
        });

        it("should throw custom error message when product is not found", async () => {
            const productId = 999;
            const axiosError = {
                isAxiosError: true,
                response: {
                    data: { message: "Producto no encontrado" },
                },
            };

            vi.mocked(api.get).mockRejectedValueOnce(axiosError);

            await expect(getProduct(productId)).rejects.toThrow("Producto no encontrado");
        });
    });

    describe("updateProduct", () => {
        it("should successfully update a product and return parsed details", async () => {
            const updatedProduct: ProductDetail = {
                ...mockProductDetail,
                price: 18000,
                stock: 8,
            };

            vi.mocked(api.put).mockResolvedValueOnce({ data: updatedProduct });

            const result = await updateProduct(updatedProduct);

            expect(api.put).toHaveBeenCalledWith(`/api/products/${updatedProduct.id}`, updatedProduct);
            expect(result).toEqual(updatedProduct);
        });

        it("should throw custom error message on Axios error response during update", async () => {
            const axiosError = {
                isAxiosError: true,
                response: {
                    data: { message: "No se pudo actualizar el producto" },
                },
            };

            vi.mocked(api.put).mockRejectedValueOnce(axiosError);

            await expect(updateProduct(mockProductDetail)).rejects.toThrow("No se pudo actualizar el producto");
        });
    });
});
