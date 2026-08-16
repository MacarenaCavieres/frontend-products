import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, type Mock } from "vitest";
import AppLayout from "@/layouts/AppLayout";
import { useCart } from "@/hooks/useCart";

vi.mock("@/hooks/useCart", () => ({
    useCart: vi.fn(),
}));

vi.mock("react-router-dom", () => ({
    Outlet: () => <div data-testid="router-outlet">Mocked Child Route</div>,
}));

vi.mock("@/components/Header", () => ({
    default: () => <header data-testid="header-component">Header</header>,
}));

vi.mock("react-toastify", () => ({
    ToastContainer: () => <div data-testid="toast-container" />,
}));

describe("AppLayout Component", () => {
    beforeEach(() => {
        vi.clearAllMocks();
        localStorage.clear();
    });

    it("should render Header, Outlet and ToastContainer correctly", () => {
        (useCart as Mock).mockReturnValue({
            state: { cart: [] },
        });

        render(<AppLayout />);

        expect(screen.getByTestId("header-component")).toBeInTheDocument();
        expect(screen.getByTestId("router-outlet")).toBeInTheDocument();
        expect(screen.getByTestId("toast-container")).toBeInTheDocument();
    });

    it("should save cart state to localStorage on mount and updates", () => {
        const mockCart = [{ id: 1, name: "Test Product", quantity: 2 }];

        (useCart as Mock).mockReturnValue({
            state: { cart: mockCart },
        });

        render(<AppLayout />);

        const storedCart = localStorage.getItem("cart");
        expect(storedCart).not.toBeNull();
        expect(JSON.parse(storedCart as string)).toEqual(mockCart);
    });
});
