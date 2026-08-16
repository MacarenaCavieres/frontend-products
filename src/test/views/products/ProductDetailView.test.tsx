import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, type Mock } from "vitest";
import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { getProduct } from "@/services/productService";
import type { ProductDetail } from "@/types/productType";
import ProductDetailView from "@/views/products/ProductDetailView";
import { buildProduct } from "@/test/helpers/helper";

vi.mock("@tanstack/react-query", () => ({
    useQuery: vi.fn(),
}));

vi.mock("react-router-dom", () => ({
    useParams: vi.fn(),
    Navigate: vi.fn(() => <div data-testid="navigate-404">Redirected to 404</div>),
}));

vi.mock("@/services/productService", () => ({
    getProduct: vi.fn(),
}));

vi.mock("@/components/product/MainSectionProductDetail", () => ({
    default: ({ data }: { data: ProductDetail }) => <div data-testid="main-section">Main Section: {data.name}</div>,
}));

vi.mock("@/components/product/SpecificationProductDetail", () => ({
    default: ({ data }: { data: ProductDetail }) => (
        <div data-testid="specification-section">Specifications: {data.name}</div>
    ),
}));

vi.mock("react-router-dom", async () => {
    const actual = await vi.importActual<typeof import("react-router-dom")>("react-router-dom");
    return {
        ...actual,
        useParams: vi.fn(),
        Navigate: ({ to }: { to: string }) => <div data-testid="navigate-redirect">{to}</div>,
    };
});

type GetProductQueryResult = UseQueryResult<ProductDetail, Error>;

describe("ProductDetailView Component", () => {
    beforeEach(() => {
        vi.clearAllMocks();
        (useParams as Mock).mockReturnValue({ productId: "123" });
    });

    it("should render loading state when query is loading", () => {
        (useQuery as Mock).mockReturnValue({
            isLoading: true,
            isError: false,
            data: undefined,
        } as Partial<GetProductQueryResult>);

        render(<ProductDetailView />);

        expect(screen.getByText("Cargando...")).toBeInTheDocument();
    });

    it("should redirect to 404 when query returns an error", () => {
        (useQuery as Mock).mockReturnValue({
            isLoading: false,
            isError: true,
            data: undefined,
        } as Partial<GetProductQueryResult>);

        render(<ProductDetailView />);

        const redirectElement = screen.getByTestId("navigate-redirect");
        expect(redirectElement).toBeInTheDocument();
        expect(redirectElement).toHaveTextContent("/404");
    });

    it("should render child components when product data is successfully fetched", () => {
        const mockProduct = buildProduct();

        (useQuery as Mock).mockReturnValue({
            isLoading: false,
            isError: false,
            data: mockProduct,
        } as Partial<GetProductQueryResult>);

        render(<ProductDetailView />);

        expect(screen.getByTestId("main-section")).toBeInTheDocument();
        expect(screen.getByTestId("specification-section")).toBeInTheDocument();

        expect(screen.getByText(`Main Section: ${mockProduct.name}`)).toBeInTheDocument();
        expect(screen.getByText(`Specifications: ${mockProduct.name}`)).toBeInTheDocument();
    });

    it("should pass parsed numeric productId to getProduct query function", () => {
        (useQuery as Mock).mockImplementation(({ queryFn }: { queryFn: () => void }) => {
            queryFn();
            return {
                isLoading: false,
                isError: false,
                data: buildProduct(),
            } as Partial<GetProductQueryResult>;
        });

        render(<ProductDetailView />);

        expect(getProduct).toHaveBeenCalledWith(123);
    });
});
