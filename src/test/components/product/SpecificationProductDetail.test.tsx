import SpecificationProductDetail from "@/components/product/SpecificationProductDetail";
import { buildProdSec, buildProduct } from "../../helpers/helper";
import { cleanup, render, screen } from "@testing-library/react";

describe("SpecificationProductDetail", () => {
    afterEach(() => {
        cleanup();
    });

    it("Should show the prod info", () => {
        render(<SpecificationProductDetail data={buildProduct()} />);

        const description = screen.getByText("El mejor mouse, el mas liviano de todo el mercado");
        const prodId = screen.getByText("1");
        const brand = screen.getByText("Samsung");
        const model = screen.getByText("SX50");
        const origin = screen.getByText("China");
        const usefulLife = screen.getByText("5 años");

        expect(description).toBeInTheDocument();
        expect(prodId).toBeInTheDocument();
        expect(brand).toBeInTheDocument();
        expect(model).toBeInTheDocument();
        expect(origin).toBeInTheDocument();
        expect(usefulLife).toBeInTheDocument();
    });

    it("Should show the static info", () => {
        render(<SpecificationProductDetail data={buildProduct()} />);

        const title = screen.getByText("Especificaciones generales");
        const id = screen.getByText("ID");
        const brand = screen.getByText("Marca");
        const model = screen.getByText("Modelo");
        const origin = screen.getByText("Origen");
        const usefulLife = screen.getByText("Vida Útil");

        expect(title).toBeInTheDocument();
        expect(id).toBeInTheDocument();
        expect(brand).toBeInTheDocument();
        expect(model).toBeInTheDocument();
        expect(origin).toBeInTheDocument();
        expect(usefulLife).toBeInTheDocument();
    });

    it("Should show the table", () => {
        render(<SpecificationProductDetail data={buildProduct()} />);

        const table = screen.getByRole("table");

        expect(table).toBeInTheDocument();
    });

    it("Should render different product information", () => {
        render(<SpecificationProductDetail data={buildProdSec()} />);

        const description = screen.getByText("El mejor teclado, el mas cremoso del mercado");
        const prodId = screen.getByText("20");
        const brand = screen.getByText("Red dragon");
        const model = screen.getByText("TYU60");
        const origin = screen.getByText("Vietnam");
        const usefulLife = screen.getByText("3 años");

        expect(description).toBeInTheDocument();
        expect(prodId).toBeInTheDocument();
        expect(brand).toBeInTheDocument();
        expect(model).toBeInTheDocument();
        expect(origin).toBeInTheDocument();
        expect(usefulLife).toBeInTheDocument();
    });
});
