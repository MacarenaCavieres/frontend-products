import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter, type InitialEntry } from "react-router-dom";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { useCart } from "@/hooks/useCart";
import type { PaymentResponseAPI } from "@/types/paymentType";
import { buildPayment } from "@/test/helpers/helper";
import PaymentSummaryView from "@/views/payments/PaymentSummaryView";

vi.mock("@/hooks/useCart");

vi.mock("@/utils/formatDate", () => ({
    formatDateTime: (date: string) => `Formatted: ${date}`,
}));

vi.mock("@/utils/formatPrice", () => ({
    formatPrice: (price: number) => `$${price.toLocaleString()}`,
}));

const mockNavigate = vi.fn();
vi.mock("react-router-dom", async () => {
    const actual = await vi.importActual("react-router-dom");
    return {
        ...actual,
        useNavigate: () => mockNavigate,
    };
});

describe("PaymentSummaryView", () => {
    const mockDispatch = vi.fn();

    beforeEach(() => {
        vi.clearAllMocks();
    });

    const renderPaymentSummaryView = (
        initialEntries: InitialEntry[] = [
            {
                pathname: "/payment/summary",
                state: { fromPayment: true },
            },
        ],
        paymentSummary: PaymentResponseAPI | null = buildPayment(),
    ) => {
        vi.mocked(useCart).mockReturnValue({
            state: {
                cart: [],
                option: "PICKUP_DELIVERY" as never,
                deliveryAddress: null,
                paymentSummary,
            },
            dispatch: mockDispatch,
            totalProducts: 0,
            totalIVA: 0,
            totalDelivery: 0,
            total: 0,
        });

        return render(
            <MemoryRouter initialEntries={initialEntries}>
                <PaymentSummaryView />
            </MemoryRouter>,
        );
    };

    it("should redirect to root home page when fromPayment flag is missing in router state", () => {
        renderPaymentSummaryView([{ pathname: "/payment/summary", state: {} }]);

        expect(mockNavigate).toHaveBeenCalledWith("/", { replace: true });
    });

    it("should render payment summary details when paymentSummary exists in cart state", () => {
        const mockPayment = buildPayment();
        renderPaymentSummaryView(
            [
                {
                    pathname: "/payment/summary",
                    state: { fromPayment: true },
                },
            ],
            mockPayment,
        );

        expect(screen.getByText("¡Pago Procesado con Éxito!")).toBeInTheDocument();
        expect(screen.getByText(mockPayment.id.toString())).toBeInTheDocument();
        expect(screen.getByText(`Formatted: ${mockPayment.createdAt}`)).toBeInTheDocument();
        expect(screen.getByText(mockPayment.address)).toBeInTheDocument();
        expect(screen.getByText(mockPayment.items[0].product.name)).toBeInTheDocument();
    });

    it("should render expired page notice when paymentSummary is null in cart state", () => {
        renderPaymentSummaryView(
            [
                {
                    pathname: "/payment/summary",
                    state: { fromPayment: true },
                },
            ],
            null,
        );

        expect(screen.getByText("La página ha expirado")).toBeInTheDocument();
        expect(
            screen.getByText(/por motivos de seguridad, el resumen temporal de la transacción ya no está disponible/i),
        ).toBeInTheDocument();
    });

    it("should navigate to my purchases page when clicking the redirection button on expired page", () => {
        renderPaymentSummaryView(
            [
                {
                    pathname: "/payment/summary",
                    state: { fromPayment: true },
                },
            ],
            null,
        );

        const purchasesButton = screen.getByRole("button", {
            name: /ir a la sección "mis compras"/i,
        });

        fireEvent.click(purchasesButton);

        expect(mockNavigate).toHaveBeenCalledWith("/users/purchases");
    });
});
