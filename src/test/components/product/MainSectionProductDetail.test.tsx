import MainSectionProductDetail from "@/components/product/MainSectionProductDetail";
import { buildProdSec } from "../../helpers/helper";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useCart } from "@/hooks/useCart";
import { DeliveryOptions } from "@/types/productType";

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

describe("MainSectionProductDetail", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it("It should render the product information", () => {
        render(<MainSectionProductDetail data={buildProdSec()} />);

        const img = screen.getByRole("img", {
            name: "Teclado",
        });
        const name = screen.getByText("Teclado");
        const price = screen.getByText("$75.990");
        const id = screen.getByText("ID: 20");
        const stock = screen.getByText("Stock disponible: 5");

        expect(img).toBeInTheDocument();
        expect(name).toBeInTheDocument();
        expect(price).toBeInTheDocument();
        expect(id).toBeInTheDocument();
        expect(stock).toBeInTheDocument();
    });

    it("Should dispatch the add-to-cart action when clicking the button", async () => {
        const dispatch = vi.fn();

        mockedUseCart.mockReturnValue({
            dispatch,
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
        });

        render(<MainSectionProductDetail data={buildProdSec()} />);

        const button = screen.getByRole("button", {
            name: "Agregar al carrito",
        });

        await userEvent.click(button);

        expect(dispatch).toHaveBeenCalledTimes(1);
        expect(dispatch).toHaveBeenCalledWith({
            type: "add-to-cart",
            payload: {
                newItem: buildProdSec(),
            },
        });
    });
});
