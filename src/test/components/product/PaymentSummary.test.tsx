import PaymentSummary from "@/components/product/PaymentSummary";
import { useCart } from "@/hooks/useCart";
import { buildProdCartItem, buildProdCartItem2 } from "@/test/helpers/helper";
import { DeliveryOptions } from "@/types/productType";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";

vi.mock("@/hooks/useCart", () => ({
    useCart: vi.fn(() => ({
        dispatch: vi.fn(),
        state: {
            cart: [],
            option: DeliveryOptions.HOME_DELIVERY,
            deliveryAddress: null,
            paymentSummary: null,
        },
        totalProducts: 0,
        totalIVA: 0,
        totalDelivery: 0,
        total: 0,
    })),
}));

const mockedUseCart = vi.mocked(useCart);

function renderComponent(handleContinuePurchase = vi.fn(), initialEntries = ["/products/cart"]) {
    const queryClient = new QueryClient({
        defaultOptions: {
            queries: {
                retry: false,
            },
        },
    });

    return render(
        <QueryClientProvider client={queryClient}>
            <MemoryRouter initialEntries={initialEntries}>
                <PaymentSummary handleContinuePurchase={handleContinuePurchase} />
            </MemoryRouter>
        </QueryClientProvider>,
    );
}

describe("PaymentSummary", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it("Should show the payment info", () => {
        mockedUseCart.mockReturnValue({
            dispatch: vi.fn(),
            state: {
                cart: [buildProdCartItem(), buildProdCartItem2()],
                option: DeliveryOptions.HOME_DELIVERY,
                deliveryAddress: null,
                paymentSummary: null,
            },
            totalProducts: 46375,
            totalIVA: 8811,
            totalDelivery: 2645,
            total: 57831,
        });

        renderComponent();

        expect(screen.getByText("Resumen de la compra")).toBeInTheDocument();
        expect(screen.getByText("$46.375")).toBeInTheDocument();
        expect(screen.getByText("IVA (19%)")).toBeInTheDocument();
        expect(screen.getByText("$8.811")).toBeInTheDocument();
        expect(screen.getByText("$57.831")).toBeInTheDocument();

        expect(screen.getByRole("button", { name: "Continuar compra" })).toBeInTheDocument();
        expect(screen.queryByText("Entrega")).not.toBeInTheDocument();
    });

    it("Should show the delivery amount", () => {
        mockedUseCart.mockReturnValue({
            dispatch: vi.fn(),
            state: {
                cart: [buildProdCartItem(), buildProdCartItem2()],
                option: DeliveryOptions.HOME_DELIVERY,
                deliveryAddress: null,
                paymentSummary: null,
            },
            totalProducts: 46375,
            totalIVA: 8811,
            totalDelivery: 2645,
            total: 57831,
        });

        renderComponent(undefined, ["/products/delivery"]);

        expect(screen.getByText("Resumen de la compra")).toBeInTheDocument();
        expect(screen.getByText("$46.375")).toBeInTheDocument();
        expect(screen.getByText("IVA (19%)")).toBeInTheDocument();
        expect(screen.getByText("$8.811")).toBeInTheDocument();
        expect(screen.getByText("$57.831")).toBeInTheDocument();
        expect(screen.queryByText("Entrega")).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Pagar" })).toBeInTheDocument();
    });

    it("Should handleContinuePurchase", async () => {
        const handleContinuePurchase = vi.fn();

        mockedUseCart.mockReturnValue({
            dispatch: vi.fn(),
            state: {
                cart: [buildProdCartItem(), buildProdCartItem2()],
                option: DeliveryOptions.HOME_DELIVERY,
                deliveryAddress: null,
                paymentSummary: null,
            },
            totalProducts: 46375,
            totalIVA: 8811,
            totalDelivery: 2645,
            total: 57831,
        });

        renderComponent(handleContinuePurchase);

        const button = screen.getByRole("button", { name: "Continuar compra" });

        await userEvent.click(button);

        expect(handleContinuePurchase).toHaveBeenCalledTimes(1);
    });
});
