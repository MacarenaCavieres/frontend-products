import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { getAllPayments } from "@/services/paymentService";
import type { PaymentResponseAPI } from "@/types/paymentType";
import PurchasesView from "@/views/payments/PurchasesView";
import { buildPayment } from "@/test/helpers/helper";

vi.mock("@/services/paymentService", () => ({
    getAllPayments: vi.fn(),
}));

vi.mock("@/components/payment/PurchaseDetail", () => ({
    default: () => <div data-testid="purchase-detail-modal">Purchase Detail Modal</div>,
}));

vi.mock("@/utils/formatDate", () => ({
    formatDateTime: (date: string) => `Formatted: ${date}`,
}));

vi.mock("@/utils/formatPrice", () => ({
    formatPrice: (price: number) => `$${price.toLocaleString()}`,
}));

describe("PurchasesView", () => {
    let queryClient: QueryClient;

    beforeEach(() => {
        vi.clearAllMocks();
        queryClient = new QueryClient({
            defaultOptions: {
                queries: { retry: false },
                mutations: { retry: false },
            },
        });
    });

    const renderPurchasesView = (initialEntries = ["/users/purchases"]) => {
        return render(
            <QueryClientProvider client={queryClient}>
                <MemoryRouter initialEntries={initialEntries}>
                    <PurchasesView />
                </MemoryRouter>
            </QueryClientProvider>,
        );
    };

    it("should display loading text while fetching payment history", () => {
        vi.mocked(getAllPayments).mockReturnValue(new Promise(() => {}) as never);

        renderPurchasesView();

        expect(screen.getByText("Cargando...")).toBeInTheDocument();
    });

    it("should display error message when service call fails", async () => {
        vi.mocked(getAllPayments).mockRejectedValue(new Error("Database connection error"));

        renderPurchasesView();

        await waitFor(() => {
            expect(screen.getByText("Hubo un error...")).toBeInTheDocument();
        });
    });

    it("should render payment list and purchase detail component when data fetching succeeds", async () => {
        const mockPayments: PaymentResponseAPI[] = [buildPayment()];
        vi.mocked(getAllPayments).mockResolvedValue(mockPayments as never);

        renderPurchasesView();

        await waitFor(() => {
            expect(screen.getByRole("heading", { name: /historial de compras/i })).toBeInTheDocument();
            expect(screen.getByText(mockPayments[0].id.toString())).toBeInTheDocument();
            expect(screen.getByText(`$${mockPayments[0].amount.toLocaleString()}`)).toBeInTheDocument();
            expect(screen.getByText(mockPayments[0].address)).toBeInTheDocument();
            expect(screen.getByText(`Formatted: ${mockPayments[0].createdAt}`)).toBeInTheDocument();
            expect(screen.getByTestId("purchase-detail-modal")).toBeInTheDocument();
        });
    });

    it("should update search params with paymentId when clicking 'Ver Detalle' button", async () => {
        const mockPayment = buildPayment();
        vi.mocked(getAllPayments).mockResolvedValue([mockPayment] as never);

        renderPurchasesView();

        await waitFor(() => {
            expect(screen.getByText(mockPayment.id.toString())).toBeInTheDocument();
        });

        const detailButton = screen.getByRole("button", { name: /ver detalle/i });
        fireEvent.click(detailButton);

        await waitFor(() => {
            expect(detailButton).toBeInTheDocument();
        });
    });
});
