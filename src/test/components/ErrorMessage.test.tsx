import ErrorsMessage from "@/components/ErrorsMessage";
import { render, screen } from "@testing-library/react";

describe("ErrorsMessage", () => {
    it("Should render the node", () => {
        const tags = (
            <p>
                Error en el formulario. <span>Revise la solucion</span>
            </p>
        );

        render(<ErrorsMessage>{tags}</ErrorsMessage>);

        const p = screen.getByText("Error en el formulario.");
        const message = screen.getByText("Revise la solucion");

        expect(p).toBeInTheDocument();
        expect(message).toBeInTheDocument();
    });

    it("Should render the message", () => {
        render(<ErrorsMessage>Error en el formulario</ErrorsMessage>);

        const p = screen.getByText("Error en el formulario");

        expect(p).toBeInTheDocument();
    });
});
