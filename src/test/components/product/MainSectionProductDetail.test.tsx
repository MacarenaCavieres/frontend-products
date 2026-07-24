import MainSectionProductDetail from "@/components/product/MainSectionProductDetail";
import { buildProdSec } from "../../helpers/helper";
import { render, screen } from "@testing-library/react";
import { CartProvider } from "@/context/CartProvider";

describe("MainSectionProductDetail", () => {
    it("It should render the product information", () => {
        render(
            <CartProvider>
                <MainSectionProductDetail data={buildProdSec()} />
            </CartProvider>,
        );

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
});
