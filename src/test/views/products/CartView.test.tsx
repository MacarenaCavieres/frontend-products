import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter, useNavigate } from "react-router-dom";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { useCart } from "@/hooks/useCart";
import { useAuth } from "@/hooks/useAuth";
import CartView from "@/views/products/CartView";

vi.mock("@/hooks/useCart", () => ({
    useCart: vi.fn(),
}));

vi.mock("@/hooks/useAuth", () => ({
    useAuth: vi.fn(),
}));

vi.mock("react-router-dom", async () => {
    const actual = await vi.importActual("react-router-dom");
    return {
        ...actual,
        useNavigate: vi.fn(),
    };
});

vi.mock("@/components/product/PaymentSummary", () => ({
    default: ({ handleContinuePurchase }: { handleContinuePurchase: () => void }) => (
        <div data-testid="payment-summary">
            <button onClick={handleContinuePurchase}>Continuar Compra Mock</button>
        </div>
    ),
}));

vi.mock("@/utils/formatPrice", () => ({
    formatPrice: (price: number) => `$${price.toLocaleString()}`,
}));

describe("CartView", () => {
    const mockNavigate = vi.fn();
    const mockDispatch = vi.fn();

    const sampleCartItem = {
        id: "prod-1",
        name: "Wireless Headphones",
        price: 15000,
        quantity: 2,
        urlImage: "https://example.com/headphones.jpg",
    };

    beforeEach(() => {
        vi.clearAllMocks();
        vi.mocked(useNavigate).mockReturnValue(mockNavigate);
        vi.mocked(useAuth).mockReturnValue({ token: "mock-jwt-token" } as never);
        vi.mocked(useCart).mockReturnValue({
            state: { cart: [] },
            dispatch: mockDispatch,
        } as never);
    });

    const renderCartView = () => {
        return render(
            <MemoryRouter>
                <CartView />
            </MemoryRouter>,
        );
    };

    it("should render empty state message when cart has no items", () => {
        renderCartView();

        expect(screen.getByRole("heading", { name: /^carrito$/i })).toBeInTheDocument();

        expect(screen.getByText("Agrega productos a tu carrito")).toBeInTheDocument();
        expect(screen.queryByTestId("payment-summary")).not.toBeInTheDocument();
    });

    it("should render list of items and payment summary when cart contains articles", () => {
        vi.mocked(useCart).mockReturnValue({
            state: { cart: [sampleCartItem] },
            dispatch: mockDispatch,
        } as never);

        renderCartView();

        expect(screen.getByText(sampleCartItem.name)).toBeInTheDocument();
        expect(screen.getByText(`$${sampleCartItem.price.toLocaleString()}`)).toBeInTheDocument();
        expect(screen.getByText(sampleCartItem.quantity.toString())).toBeInTheDocument();
        expect(screen.getByAltText(`Foto del producto ${sampleCartItem.name}`)).toBeInTheDocument();
        expect(screen.getByTestId("payment-summary")).toBeInTheDocument();
    });

    it("should dispatch 'increase-quantity' action when clicking increase button", () => {
        vi.mocked(useCart).mockReturnValue({
            state: { cart: [sampleCartItem] },
            dispatch: mockDispatch,
        } as never);

        renderCartView();

        // Target increase quantity button by looking for all buttons inside list item
        const buttons = screen.getAllByRole("button");
        const increaseButton = buttons[1]; // First is decrease, second is increase

        fireEvent.click(increaseButton);

        expect(mockDispatch).toHaveBeenCalledWith({
            type: "increase-quantity",
            payload: { id: sampleCartItem.id },
        });
    });

    it("should dispatch 'decrease-quantity' action when clicking decrease button", () => {
        vi.mocked(useCart).mockReturnValue({
            state: { cart: [sampleCartItem] },
            dispatch: mockDispatch,
        } as never);

        renderCartView();

        const buttons = screen.getAllByRole("button");
        const decreaseButton = buttons[0];

        fireEvent.click(decreaseButton);

        expect(mockDispatch).toHaveBeenCalledWith({
            type: "decrease-quantity",
            payload: { id: sampleCartItem.id },
        });
    });

    it("should dispatch 'remove-article' action when clicking remove button", () => {
        vi.mocked(useCart).mockReturnValue({
            state: { cart: [sampleCartItem] },
            dispatch: mockDispatch,
        } as never);

        renderCartView();

        const removeButton = screen.getByRole("button", { name: /remover artículo/i });
        fireEvent.click(removeButton);

        expect(mockDispatch).toHaveBeenCalledWith({
            type: "remove-article",
            payload: { id: sampleCartItem.id },
        });
    });

    it("should navigate to delivery page when continuing purchase as an authenticated user", () => {
        vi.mocked(useAuth).mockReturnValue({ token: "valid-token" } as never);
        vi.mocked(useCart).mockReturnValue({
            state: { cart: [sampleCartItem] },
            dispatch: mockDispatch,
        } as never);

        renderCartView();

        const continueButton = screen.getByRole("button", { name: /continuar compra mock/i });
        fireEvent.click(continueButton);

        expect(mockNavigate).toHaveBeenCalledWith("/products/delivery");
    });

    it("should navigate to login page with state redirect when continuing purchase without authentication", () => {
        vi.mocked(useAuth).mockReturnValue({ token: null } as never);
        vi.mocked(useCart).mockReturnValue({
            state: { cart: [sampleCartItem] },
            dispatch: mockDispatch,
        } as never);

        renderCartView();

        const continueButton = screen.getByRole("button", { name: /continuar compra mock/i });
        fireEvent.click(continueButton);

        expect(mockNavigate).toHaveBeenCalledWith("/auth/login", {
            state: { from: "/products/cart" },
        });
    });
});
