import PurchaseDetail from "@/components/payment/PurchaseDetail";
import { getPaymentDetail } from "@/services/paymentService";
import { buildPayment } from "@/test/helpers/helper";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

vi.mock("@/services/paymentService");

const mockedPayment = vi.mocked(getPaymentDetail);

const mockSetSearchParams = vi.fn();
vi.mock("react-router-dom", async () => {
    const actual = await vi.importActual("react-router-dom");
    return {
        ...actual,
        useSearchParams: () => {
            const params = new URLSearchParams();
            params.set("paymentId", "1");
            return [params, mockSetSearchParams];
        },
    };
});

function renderComponent() {
    const queryClient = new QueryClient({
        defaultOptions: {
            queries: {
                retry: false,
            },
        },
    });

    return render(
        <QueryClientProvider client={queryClient}>
            <PurchaseDetail />
        </QueryClientProvider>,
    );
}

describe("PurchaseDetail", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it("Should show payment info", async () => {
        mockedPayment.mockResolvedValue(buildPayment());

        renderComponent();

        expect(await screen.findByText("Alameda 12")).toBeInTheDocument();
        expect(screen.getAllByText("$18.897")[1]).toBeInTheDocument();
        expect(screen.getByText("Mouse")).toBeInTheDocument();
        expect(screen.getByText("Samsung · YSZXFCDS345")).toBeInTheDocument();
        expect(screen.getByText("Detalle de la Compra")).toBeInTheDocument();
        expect(screen.getByText("Comprobante digital de transacción")).toBeInTheDocument();
        expect(screen.getByRole("img", { name: "Mouse" })).toBeInTheDocument();
    });

    it("Should handleClose", async () => {
        mockedPayment.mockResolvedValue(buildPayment());

        renderComponent();

        const button = await screen.findByRole("button", {
            name: "Cerrar Registro",
        });

        await userEvent.click(button);

        expect(mockSetSearchParams).toHaveBeenCalledTimes(1);

        const expectedParams = new URLSearchParams();
        expect(mockSetSearchParams).toHaveBeenCalledWith(expectedParams);
    });

    it("Should clear paymentId from searchParams when clicking the X button in the header", async () => {
        mockedPayment.mockResolvedValue(buildPayment());

        renderComponent();

        await screen.findByText("Alameda 12");

        const buttons = screen.getAllByRole("button");
        const xButton = buttons[0];

        await userEvent.click(xButton);

        expect(mockSetSearchParams).toHaveBeenCalledTimes(1);
        const expectedParams = new URLSearchParams();
        expect(mockSetSearchParams).toHaveBeenCalledWith(expectedParams);
    });

    it("Should show 'Hubo un error...'", async () => {
        mockedPayment.mockRejectedValue(new Error("Backend error"));

        renderComponent();

        expect(await screen.findByText("Hubo un error...")).toBeInTheDocument();
    });

    it("Should show 'Cargando...'", () => {
        mockedPayment.mockImplementation(() => new Promise(() => {}));

        renderComponent();

        expect(screen.getByText("Cargando...")).toBeInTheDocument();
    });
});
