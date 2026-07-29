import CreateProductForm from "@/components/inventory/CreateProductForm";
import { createProduct } from "@/services/productService";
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

const mockedCreateProduct = vi.mocked(createProduct);

function renderComponent(setIsModalCreateOpen = vi.fn()) {
    const queryClient = new QueryClient({
        defaultOptions: {
            queries: { retry: false },
            mutations: { retry: false },
        },
    });

    return render(
        <QueryClientProvider client={queryClient}>
            <CreateProductForm setIsModalCreateOpen={setIsModalCreateOpen} />
        </QueryClientProvider>,
    );
}

describe("CreateProductForm", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it("Should call API and show success toast when form is submitted correctly", async () => {
        mockedCreateProduct.mockResolvedValue("Creado");
        const setIsModalCreateOpen = vi.fn();

        renderComponent(setIsModalCreateOpen);

        const urlInput = screen.getByLabelText("URL Imagen");
        const stockInput = screen.getByLabelText("Stock");
        const priceInput = screen.getByLabelText("Precio");
        const nameInput = screen.getByLabelText("Nombre");
        const brandInput = screen.getByLabelText("Marca");
        const modelInput = screen.getByLabelText("Modelo");
        const originInput = screen.getByLabelText("Origen");
        const usefulLifeInput = screen.getByLabelText("Vida útil");
        const descriptionInput = screen.getByLabelText("Descripción");

        const submitButton = screen.getByRole("button", { name: "Crear" });

        await userEvent.type(urlInput, "https://imagenes.com");
        await userEvent.type(stockInput, "20");
        await userEvent.type(priceInput, "49990");
        await userEvent.type(nameInput, "Mouse Gamer Pro");
        await userEvent.type(brandInput, "Logitech");
        await userEvent.type(modelInput, "G Pro Wireless");
        await userEvent.type(originInput, "China");
        await userEvent.type(usefulLifeInput, "3 años");
        await userEvent.type(descriptionInput, "El mouse más rápido y preciso del mercado");

        await userEvent.click(submitButton);

        expect(mockedCreateProduct).toHaveBeenCalledTimes(1);
        expect(mockedCreateProduct).toHaveBeenCalledWith(
            expect.objectContaining({
                urlImage: "https://imagenes.com",
                stock: 20,
                price: 49990,
                name: "Mouse Gamer Pro",
                brand: "Logitech",
                model: "G Pro Wireless",
                origin: "China",
                usefulLife: "3 años",
                description: "El mouse más rápido y preciso del mercado",
            }),
            expect.any(Object),
        );

        expect(toast.success).toHaveBeenCalledWith("Producto creado exitosamente");
        expect(setIsModalCreateOpen).toHaveBeenCalledWith(false);
    });

    it("Should show error messages when numeric fields are negative", async () => {
        mockedCreateProduct.mockResolvedValue("Creado");
        const setIsModalCreateOpen = vi.fn();

        renderComponent(setIsModalCreateOpen);

        const urlInput = screen.getByLabelText("URL Imagen");
        const stockInput = screen.getByLabelText("Stock");
        const priceInput = screen.getByLabelText("Precio");
        const nameInput = screen.getByLabelText("Nombre");
        const brandInput = screen.getByLabelText("Marca");
        const modelInput = screen.getByLabelText("Modelo");
        const originInput = screen.getByLabelText("Origen");
        const usefulLifeInput = screen.getByLabelText("Vida útil");
        const descriptionInput = screen.getByLabelText("Descripción");

        const submitButton = screen.getByRole("button", { name: "Crear" });

        await userEvent.type(urlInput, "https://imagenes.com");
        await userEvent.clear(stockInput);
        await userEvent.type(stockInput, "-5");
        await userEvent.clear(priceInput);
        await userEvent.type(priceInput, "-49990");
        await userEvent.type(nameInput, "Mouse Gamer Pro");
        await userEvent.type(brandInput, "Logitech");
        await userEvent.type(modelInput, "G Pro Wireless");
        await userEvent.type(originInput, "China");
        await userEvent.type(usefulLifeInput, "3 años");
        await userEvent.type(descriptionInput, "El mouse más rápido y preciso del mercado");

        await userEvent.click(submitButton);

        expect(screen.getByText("La cantidad no puede ser menor a 0")).toBeInTheDocument();
        expect(screen.getByText("El precio no puede ser menor a 0")).toBeInTheDocument();
        expect(mockedCreateProduct).not.toHaveBeenCalled();
    });

    it("Should show an error message when the URL format is invalid", async () => {
        mockedCreateProduct.mockResolvedValue("Creado");
        const setIsModalCreateOpen = vi.fn();

        renderComponent(setIsModalCreateOpen);

        const urlInput = screen.getByLabelText("URL Imagen");
        const stockInput = screen.getByLabelText("Stock");
        const priceInput = screen.getByLabelText("Precio");
        const nameInput = screen.getByLabelText("Nombre");
        const brandInput = screen.getByLabelText("Marca");
        const modelInput = screen.getByLabelText("Modelo");
        const originInput = screen.getByLabelText("Origen");
        const usefulLifeInput = screen.getByLabelText("Vida útil");
        const descriptionInput = screen.getByLabelText("Descripción");

        const submitButton = screen.getByRole("button", { name: "Crear" });

        await userEvent.clear(urlInput);
        await userEvent.type(urlInput, "htt:/imagenes.com");
        await userEvent.type(stockInput, "5");
        await userEvent.type(priceInput, "49990");
        await userEvent.type(nameInput, "Mouse Gamer Pro");
        await userEvent.type(brandInput, "Logitech");
        await userEvent.type(modelInput, "G Pro Wireless");
        await userEvent.type(originInput, "China");
        await userEvent.type(usefulLifeInput, "3 años");
        await userEvent.type(descriptionInput, "El mouse más rápido y preciso del mercado");

        await userEvent.click(submitButton);

        expect(
            screen.getByText(
                "Debe ser una URL válida (http/https) y terminar en una extensión de imagen (.jpg, .png, .webp)",
            ),
        ).toBeInTheDocument();
        expect(mockedCreateProduct).not.toHaveBeenCalled();
    });

    it("Should show error messages when fields contain forbidden HTML-like characters", async () => {
        mockedCreateProduct.mockResolvedValue("Creado");
        const setIsModalCreateOpen = vi.fn();

        renderComponent(setIsModalCreateOpen);

        const urlInput = screen.getByLabelText("URL Imagen");
        const stockInput = screen.getByLabelText("Stock");
        const priceInput = screen.getByLabelText("Precio");
        const nameInput = screen.getByLabelText("Nombre");
        const brandInput = screen.getByLabelText("Marca");
        const modelInput = screen.getByLabelText("Modelo");
        const originInput = screen.getByLabelText("Origen");
        const usefulLifeInput = screen.getByLabelText("Vida útil");
        const descriptionInput = screen.getByLabelText("Descripción");

        const submitButton = screen.getByRole("button", { name: "Crear" });

        await userEvent.type(urlInput, "https://imagenes.com");
        await userEvent.type(stockInput, "5");
        await userEvent.type(priceInput, "49990");
        await userEvent.type(nameInput, "<script>");
        await userEvent.type(brandInput, "Logitech");
        await userEvent.type(modelInput, "G Pro Wireless");
        await userEvent.type(originInput, "China");
        await userEvent.type(usefulLifeInput, "3 años");
        await userEvent.type(descriptionInput, "El mouse más rápido y preciso del mercado");

        await userEvent.click(submitButton);

        expect(screen.getByText("El nombre contiene caracteres no permitidos (evite usar < o >)")).toBeInTheDocument();
        expect(mockedCreateProduct).not.toHaveBeenCalled();
    });

    it("Should render the Spinner and disable buttons while the mutation is pending", async () => {
        mockedCreateProduct.mockImplementation(() => new Promise(() => {}));
        const setIsModalCreateOpen = vi.fn();

        renderComponent(setIsModalCreateOpen);

        const urlInput = screen.getByLabelText("URL Imagen");
        const stockInput = screen.getByLabelText("Stock");
        const priceInput = screen.getByLabelText("Precio");
        const nameInput = screen.getByLabelText("Nombre");
        const brandInput = screen.getByLabelText("Marca");
        const modelInput = screen.getByLabelText("Modelo");
        const originInput = screen.getByLabelText("Origen");
        const usefulLifeInput = screen.getByLabelText("Vida útil");
        const descriptionInput = screen.getByLabelText("Descripción");

        const submitButton = screen.getByRole("button", { name: "Crear" });
        const closeButton = screen.getByRole("button", { name: "Cerrar" });

        await userEvent.type(urlInput, "https://imagenes.com");
        await userEvent.type(stockInput, "5");
        await userEvent.type(priceInput, "49990");
        await userEvent.type(nameInput, "Mouse Gamer Pro");
        await userEvent.type(brandInput, "Logitech");
        await userEvent.type(modelInput, "G Pro Wireless");
        await userEvent.type(originInput, "China");
        await userEvent.type(usefulLifeInput, "3 años");
        await userEvent.type(descriptionInput, "El mouse más rápido y preciso del mercado");

        await userEvent.click(submitButton);

        expect(screen.queryByText("Crear")).not.toBeInTheDocument();

        expect(submitButton).toBeDisabled();
        expect(closeButton).toBeDisabled();
    });

    it("Should call setIsModalCreateOpen with false when clicking the top close cross", async () => {
        const setIsModalCreateOpen = vi.fn();
        renderComponent(setIsModalCreateOpen);

        const closeCrossButton = screen.getByRole("button", { name: "×" });

        await userEvent.click(closeCrossButton);

        expect(setIsModalCreateOpen).toHaveBeenCalledTimes(1);
        expect(setIsModalCreateOpen).toHaveBeenCalledWith(false);
    });

    it("Should call setIsModalCreateOpen with false when clicking the close button", async () => {
        const setIsModalCreateOpen = vi.fn();
        renderComponent(setIsModalCreateOpen);

        const closeButton = screen.getByRole("button", { name: "Cerrar" });

        await userEvent.click(closeButton);

        expect(setIsModalCreateOpen).toHaveBeenCalledTimes(1);
        expect(setIsModalCreateOpen).toHaveBeenCalledWith(false);
    });

    it("Should show an error toast and preserve form data when the API execution fails", async () => {
        const setIsModalCreateOpen = vi.fn();
        renderComponent(setIsModalCreateOpen);

        const closeButton = screen.getByRole("button", { name: "Cerrar" });

        await userEvent.click(closeButton);

        expect(setIsModalCreateOpen).toHaveBeenCalledTimes(1);
        expect(setIsModalCreateOpen).toHaveBeenCalledWith(false);
    });

    it("Should show an error toast and preserve form data when the API execution fails", async () => {
        const serverError = { message: "El código de modelo ya existe" };
        mockedCreateProduct.mockRejectedValue(serverError);

        const setIsModalCreateOpen = vi.fn();
        renderComponent(setIsModalCreateOpen);

        const urlInput = screen.getByLabelText("URL Imagen");
        const stockInput = screen.getByLabelText("Stock");
        const priceInput = screen.getByLabelText("Precio");
        const nameInput = screen.getByLabelText("Nombre");
        const submitButton = screen.getByRole("button", { name: "Crear" });

        await userEvent.type(urlInput, "https://imagenes.com");
        await userEvent.type(stockInput, "10");
        await userEvent.type(priceInput, "15000");
        await userEvent.type(nameInput, "Mouse de prueba");

        await userEvent.click(submitButton);

        await vi.waitFor(() => {
            expect(toast.error).toHaveBeenCalledWith("Producto no se pudo crear; El código de modelo ya existe");
        });

        //  Validamos que el modal NO se haya cerrado
        expect(setIsModalCreateOpen).not.toHaveBeenCalled();

        //  Validamos que los datos del formulario se preserven intactos (no hubo reset)
        expect(urlInput).toHaveValue("https://imagenes.com");
        expect(stockInput).toHaveValue(10);
        expect(priceInput).toHaveValue(15000);
        expect(nameInput).toHaveValue("Mouse de prueba");
    });
});
