import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { useQuery } from "@tanstack/react-query";
import InventoryView from "@/views/products/InventoryView";
import { buildProduct } from "@/test/helpers/helper";

vi.mock("@tanstack/react-query", () => ({
    useQuery: vi.fn(),
}));

vi.mock("@/components/inventory/TableProducts", () => ({
    default: ({ handleOpenModal }: { handleOpenModal: (id: string) => void }) => (
        <div data-testid="table-products">
            <button onClick={() => handleOpenModal("prod-123")}>Ver Producto Mock</button>
        </div>
    ),
}));

vi.mock("@/components/inventory/CreateProductForm", () => ({
    default: ({ setIsModalCreateOpen }: { setIsModalCreateOpen: (value: boolean) => void }) => (
        <div data-testid="create-product-form">
            <span>Formulario Crear Producto</span>
            <button onClick={() => setIsModalCreateOpen(false)}>Cerrar Crear</button>
        </div>
    ),
}));

vi.mock("@/components/inventory/EditProductForm", () => ({
    default: ({ handleCloseModal }: { handleCloseModal: () => void }) => (
        <div data-testid="edit-product-form">
            <span>Formulario Editar Producto</span>
            <button onClick={handleCloseModal}>Cerrar Editar</button>
        </div>
    ),
}));

vi.mock("@/components/Spinner", () => ({
    default: () => <div data-testid="spinner">Cargando...</div>,
}));

vi.mock("@/utils/formatPrice", () => ({
    formatPrice: (price: number) => `$${price.toLocaleString()}`,
}));

vi.mock("@/utils/formatDate", () => ({
    formatDateTime: (date: string) => `Formatted: ${date}`,
}));

describe("InventoryView", () => {
    beforeEach(() => {
        vi.clearAllMocks();
        vi.mocked(useQuery).mockReturnValue({
            data: undefined,
            isLoading: false,
            isError: false,
        } as never);
    });

    const renderInventoryView = () => render(<InventoryView />);

    it("should render main title, add product button and products table", () => {
        renderInventoryView();

        expect(screen.getByRole("heading", { name: /^inventario$/i })).toBeInTheDocument();
        expect(screen.getByRole("button", { name: /agregar producto/i })).toBeInTheDocument();
        expect(screen.getByTestId("table-products")).toBeInTheDocument();
    });

    it("should open and close the creation modal when clicking the create product button", () => {
        renderInventoryView();

        const addButton = screen.getByRole("button", { name: /agregar producto/i });
        fireEvent.click(addButton);

        expect(screen.getByTestId("create-product-form")).toBeInTheDocument();

        const closeCreateButton = screen.getByRole("button", { name: /cerrar crear/i });
        fireEvent.click(closeCreateButton);

        expect(screen.queryByTestId("create-product-form")).not.toBeInTheDocument();
    });

    it("should render spinner inside detail modal while fetching product data", () => {
        vi.mocked(useQuery).mockReturnValue({
            data: undefined,
            isLoading: true,
            isError: false,
        } as never);

        renderInventoryView();

        const openDetailButton = screen.getByRole("button", { name: /ver producto mock/i });
        fireEvent.click(openDetailButton);

        expect(screen.getByText("Detalles del Producto")).toBeInTheDocument();
        expect(screen.getByTestId("spinner")).toBeInTheDocument();
    });

    it("should display product details when modal is open and data is loaded", () => {
        vi.mocked(useQuery).mockReturnValue({
            data: buildProduct(),
            isLoading: false,
            isError: false,
        } as never);

        renderInventoryView();

        const openDetailButton = screen.getByRole("button", { name: /ver producto mock/i });
        fireEvent.click(openDetailButton);

        expect(screen.getByText(buildProduct().name)).toBeInTheDocument();
        expect(screen.getByText(buildProduct().brand)).toBeInTheDocument();
        expect(screen.getByText("$45.990")).toBeInTheDocument();
        expect(screen.getByText(buildProduct().stock.toString())).toBeInTheDocument();
        expect(screen.getByAltText(buildProduct().name)).toHaveAttribute("src", buildProduct().urlImage);
    });

    it("should toggle to edit mode form when clicking the edit button in detail modal", () => {
        vi.mocked(useQuery).mockReturnValue({
            data: buildProduct(),
            isLoading: false,
            isError: false,
        } as never);

        renderInventoryView();

        const openDetailButton = screen.getByRole("button", { name: /ver producto mock/i });
        fireEvent.click(openDetailButton);

        const editButton = screen.getByRole("button", { name: /editar/i });
        fireEvent.click(editButton);

        expect(screen.getByTestId("edit-product-form")).toBeInTheDocument();
    });

    it("should close detail modal when clicking the close button", () => {
        vi.mocked(useQuery).mockReturnValue({
            data: buildProduct(),
            isLoading: false,
            isError: false,
        } as never);

        renderInventoryView();

        const openDetailButton = screen.getByRole("button", { name: /ver producto mock/i });
        fireEvent.click(openDetailButton);

        expect(screen.getByText("Detalles del Producto")).toBeInTheDocument();

        const closeButton = screen.getByRole("button", { name: "×" });
        fireEvent.click(closeButton);

        expect(screen.queryByText("Detalles del Producto")).not.toBeInTheDocument();
    });

    it("should show error message inside modal if product fetch fails", () => {
        vi.mocked(useQuery).mockReturnValue({
            data: undefined,
            isLoading: false,
            isError: true,
        } as never);

        renderInventoryView();

        const openDetailButton = screen.getByRole("button", { name: /ver producto mock/i });
        fireEvent.click(openDetailButton);

        expect(screen.getByText(/ocurrió un error al cargar la información del producto/i)).toBeInTheDocument();
    });
});
