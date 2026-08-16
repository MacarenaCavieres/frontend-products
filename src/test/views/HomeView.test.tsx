import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, type Mock } from "vitest";
import HomeView from "@/views/HomeView";
import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import type { ProductDetail } from "@/types/productType";

vi.mock("@tanstack/react-query", () => ({
    useQuery: vi.fn(),
}));

vi.mock("@/services/productService", () => ({
    getAllProducts: vi.fn(),
}));

vi.mock("react-router-dom", async () => {
    const actual = await vi.importActual<typeof import("react-router-dom")>("react-router-dom");
    return {
        ...actual,
        Link: ({ children, to, className }: { children: React.ReactNode; to: string; className?: string }) => (
            <a href={to} className={className} data-testid="product-link">
                {children}
            </a>
        ),
    };
});

vi.mock("@/components/product/ProductCard", () => ({
    default: ({ product }: { product: ProductDetail }) => (
        <div data-testid={`product-card-${product.id}`}>{product.name}</div>
    ),
}));

type GetProductsQueryResult = UseQueryResult<ProductDetail[], Error>;

describe("HomeView Component", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it("should render loading state when query is loading", () => {
        (useQuery as Mock).mockReturnValue({
            isLoading: true,
            isError: false,
            data: undefined,
        } as Partial<GetProductsQueryResult>);

        render(<HomeView />);

        expect(screen.getByText("Cargando...")).toBeInTheDocument();
    });

    it("should render error state when query fails", () => {
        (useQuery as Mock).mockReturnValue({
            isLoading: false,
            isError: true,
            data: undefined,
        } as Partial<GetProductsQueryResult>);

        render(<HomeView />);

        expect(screen.getByText("Hubo un error...")).toBeInTheDocument();
    });

    it("should render product list with correct links when data is successfully fetched", () => {
        const mockProducts: ProductDetail[] = [
            { id: 1, name: "Laptop" } as ProductDetail,
            { id: 2, name: "Mouse" } as ProductDetail,
        ];

        (useQuery as Mock).mockReturnValue({
            isLoading: false,
            isError: false,
            data: mockProducts,
        } as Partial<GetProductsQueryResult>);

        render(<HomeView />);

        expect(screen.getByText("Products")).toBeInTheDocument();

        expect(screen.getByTestId("product-card-1")).toHaveTextContent("Laptop");
        expect(screen.getByTestId("product-card-2")).toHaveTextContent("Mouse");

        const links = screen.getAllByTestId("product-link");
        expect(links).toHaveLength(2);
        expect(links[0]).toHaveAttribute("href", "/products/1");
        expect(links[1]).toHaveAttribute("href", "/products/2");
    });
});
