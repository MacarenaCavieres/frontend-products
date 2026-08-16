import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import AuthLayout from "@/layouts/AuthLayout";

vi.mock("react-router-dom", () => ({
    Outlet: () => <div data-testid="auth-outlet">Mocked Auth Content</div>,
}));

vi.mock("@/components/Header", () => ({
    default: () => <header data-testid="header-component">Header</header>,
}));

vi.mock("react-toastify", () => ({
    ToastContainer: () => <div data-testid="toast-container" />,
}));

describe("AuthLayout Component", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it("should render Header, Outlet content, and ToastContainer", () => {
        render(<AuthLayout />);

        expect(screen.getByTestId("header-component")).toBeInTheDocument();
        expect(screen.getByTestId("auth-outlet")).toBeInTheDocument();
        expect(screen.getByTestId("toast-container")).toBeInTheDocument();
    });
});
