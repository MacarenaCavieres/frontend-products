import EditProductForm from "@/components/inventory/EditProductForm";
import { updateProduct } from "@/services/productService";
import { buildProdSec, buildProduct } from "@/test/helpers/helper";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { toast } from "react-toastify";

vi.mock("@/services/productService");
vi.mock("react-toastify", () => ({
    toast: {
        success: vi.fn(),
        error: vi.fn(),
    },
}));

const mockedEditProduct = vi.mocked(updateProduct);

function renderComponent(product = buildProduct(), handleCloseModal = vi.fn(), setIsEditMode = vi.fn()) {
    const queryClient = new QueryClient({
        defaultOptions: {
            queries: { retry: false },
            mutations: { retry: false },
        },
    });

    return render(
        <QueryClientProvider client={queryClient}>
            <EditProductForm product={product} handleCloseModal={handleCloseModal} setIsEditMode={setIsEditMode} />
        </QueryClientProvider>,
    );
}

describe("EditProductForm", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it("Should initialize form fields with product default values", () => {
        const mockProduct = buildProduct();

        renderComponent(mockProduct);

        expect(screen.getByLabelText("Nombre")).toHaveValue(mockProduct.name);
        expect(screen.getByLabelText("Precio")).toHaveValue(mockProduct.price);
        expect(screen.getByLabelText("Stock")).toHaveValue(mockProduct.stock);
        expect(screen.getByLabelText("URL Imagen")).toHaveValue(mockProduct.urlImage);
        expect(screen.getByLabelText("Marca")).toHaveValue(mockProduct.brand);
        expect(screen.getByLabelText("Modelo")).toHaveValue(mockProduct.model);
        expect(screen.getByLabelText("Origen")).toHaveValue(mockProduct.origin);
        expect(screen.getByLabelText("Vida útil")).toHaveValue(mockProduct.usefulLife);
        expect(screen.getByLabelText("Descripción")).toHaveValue(mockProduct.description);
    });

    it("Should call API and show success toast when form is submitted correctly", async () => {
        mockedEditProduct.mockResolvedValue(buildProdSec());

        renderComponent();

        const urlInput = screen.getByLabelText("URL Imagen");
        const stockInput = screen.getByLabelText("Stock");
        const priceInput = screen.getByLabelText("Precio");
        const nameInput = screen.getByLabelText("Nombre");
        const brandInput = screen.getByLabelText("Marca");
        const modelInput = screen.getByLabelText("Modelo");
        const originInput = screen.getByLabelText("Origen");
        const usefulLifeInput = screen.getByLabelText("Vida útil");
        const descriptionInput = screen.getByLabelText("Descripción");

        const submitButton = screen.getByRole("button", { name: "Editar" });

        await userEvent.clear(urlInput);
        await userEvent.type(urlInput, "https://www.github.com/");
        await userEvent.clear(stockInput);
        await userEvent.type(stockInput, "5");
        await userEvent.clear(priceInput);
        await userEvent.type(priceInput, "75990");
        await userEvent.clear(nameInput);
        await userEvent.type(nameInput, "Teclado");
        await userEvent.clear(brandInput);
        await userEvent.type(brandInput, "Red dragon");
        await userEvent.clear(modelInput);
        await userEvent.type(modelInput, "TYU60");
        await userEvent.clear(originInput);
        await userEvent.type(originInput, "Vietnam");
        await userEvent.clear(usefulLifeInput);
        await userEvent.type(usefulLifeInput, "3 años");
        await userEvent.clear(descriptionInput);
        await userEvent.type(descriptionInput, "El mejor teclado, el mas cremoso del mercado");

        await userEvent.click(submitButton);

        expect(mockedEditProduct).toHaveBeenCalledTimes(1);
        expect(mockedEditProduct).toHaveBeenCalledWith(
            expect.objectContaining({
                urlImage: "https://www.github.com/",
                stock: 5,
                price: 75990,
                name: "Teclado",
                brand: "Red dragon",
                model: "TYU60",
                origin: "Vietnam",
                usefulLife: "3 años",
                description: "El mejor teclado, el mas cremoso del mercado",
            }),
            expect.any(Object),
        );

        expect(toast.success).toHaveBeenCalledWith("Producto actualizado correctamente");
    });

    it("Should show error messages when fields are updated with illegal HTML characters", async () => {
        renderComponent();

        const nameInput = screen.getByLabelText("Nombre");
        const submitButton = screen.getByRole("button", { name: "Editar" });

        await userEvent.clear(nameInput);
        await userEvent.type(nameInput, "<script>alert('hack')</script>");

        await userEvent.click(submitButton);

        expect(
            await screen.findByText("El nombre contiene caracteres no permitidos (evite usar < o >)"),
        ).toBeInTheDocument();
        expect(mockedEditProduct).not.toHaveBeenCalled();
    });

    it("Should render Spinner and disable buttons while update mutation is pending", async () => {
        mockedEditProduct.mockImplementation(() => new Promise(() => {}));

        renderComponent();

        const submitButton = screen.getByRole("button", { name: "Editar" });
        const closeButton = screen.getByRole("button", { name: "Cerrar" });

        await userEvent.click(submitButton);

        await vi.waitFor(() => {
            expect(screen.queryByText("Editar")).not.toBeInTheDocument();
            expect(submitButton).toBeDisabled();
            expect(closeButton).toBeDisabled();
        });
    });

    it("Should show an error toast and keep the form editable if the API fails", async () => {
        const apiError = { message: "Error de conexión con la base de datos" };
        mockedEditProduct.mockRejectedValue(apiError);

        const setIsEditMode = vi.fn();
        renderComponent(buildProduct(), vi.fn(), setIsEditMode);

        const submitButton = screen.getByRole("button", { name: "Editar" });

        await userEvent.click(submitButton);

        await vi.waitFor(() => {
            expect(toast.error).toHaveBeenCalledWith(
                "No se pudo actualizar el producto; Error de conexión con la base de datos",
            );
        });

        expect(setIsEditMode).not.toHaveBeenCalled();
    });

    it("Should call handleCloseModal when clicking the close button", async () => {
        const handleCloseModal = vi.fn();
        renderComponent(buildProduct(), handleCloseModal, vi.fn());

        const closeButton = screen.getByRole("button", { name: "Cerrar" });

        await userEvent.click(closeButton);

        expect(handleCloseModal).toHaveBeenCalledTimes(1);
    });
});
