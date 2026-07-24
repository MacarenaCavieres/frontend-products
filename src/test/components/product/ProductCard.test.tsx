import ProductCard from "@/components/product/ProductCard";
import { render, screen } from "@testing-library/react";
import { buildProdSec, buildProduct } from "../../helpers/helper";

describe("ProductCard", () => {
    it("Should render the product information", () => {
        render(<ProductCard product={buildProduct()} />);

        const prodName = screen.getByText("Mouse");
        const img = screen.getByRole("img", {
            name: "Mouse",
        });
        const price = screen.getByText("$45.990");

        expect(prodName).toBeInTheDocument();
        expect(img).toBeInTheDocument();
        expect(price).toBeInTheDocument();
        expect(img).toHaveAttribute("src", "https://www.google.com/");
    });

    it("Should render different product information", () => {
        render(<ProductCard product={buildProdSec()} />);

        const prodName = screen.getByText("Teclado");
        const img = screen.getByRole("img", {
            name: "Teclado",
        });
        const price = screen.getByText("$75.990");

        expect(prodName).toBeInTheDocument();
        expect(img).toBeInTheDocument();
        expect(price).toBeInTheDocument();
        expect(img).toHaveAttribute("src", "https://www.github.com/");
    });
});
