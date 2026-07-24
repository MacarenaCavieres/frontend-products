import TableProducts from "@/components/inventory/TableProducts";
import { buildProduct } from "../../helpers/helper";
import { getAllProducts } from "@/services/productService";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

vi.mock("@/services/productService");

const mockedGetAllProducts = vi.mocked(getAllProducts);

function renderComponent(handleOpenModal = vi.fn()) {
    const queryClient = new QueryClient({
        defaultOptions: {
            queries: {
                retry: false,
            },
        },
    });

    return render(
        <QueryClientProvider client={queryClient}>
            <TableProducts handleOpenModal={handleOpenModal} />
        </QueryClientProvider>,
    );
}

describe("TableProducts", () => {
    it("Should render the products", async () => {
        mockedGetAllProducts.mockResolvedValue([buildProduct()]);

        renderComponent();

        expect(await screen.findByText("Mouse")).toBeInTheDocument();
        expect(screen.getByText("$45.990")).toBeInTheDocument();
        expect(screen.getByText("5")).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Ver" })).toBeInTheDocument();
    });

    it("Should show 'Hubo un error...'", async () => {
        mockedGetAllProducts.mockRejectedValue(new Error("Backend error"));

        renderComponent();

        expect(await screen.findByText("Hubo un error...")).toBeInTheDocument();
    });

    it("Should show 'Cargando...'", () => {
        mockedGetAllProducts.mockImplementation(() => new Promise(() => {}));

        renderComponent();

        expect(screen.getByText("Cargando...")).toBeInTheDocument();
    });

    it("Should call callback with the right id", async () => {
        mockedGetAllProducts.mockResolvedValue([buildProduct()]);
        const handleOpenModal = vi.fn();

        renderComponent(handleOpenModal);

        const button = await screen.findByRole("button", {
            name: "Ver",
        });

        await userEvent.click(button);

        expect(handleOpenModal).toHaveBeenCalledTimes(1);
        expect(handleOpenModal).toHaveBeenCalledWith(1);
    });
});
