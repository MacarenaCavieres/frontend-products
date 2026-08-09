import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter, type InitialEntry } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { registerUser } from "@/services/authService";
import { toast } from "react-toastify";
import RegisterView from "@/views/auth/RegisterView";
import { buildUser } from "@/test/helpers/helper";

vi.mock("@/services/authService", () => ({
    registerUser: vi.fn(),
}));

vi.mock("react-toastify", () => ({
    toast: {
        success: vi.fn(),
        error: vi.fn(),
    },
}));

const mockNavigate = vi.fn();
vi.mock("react-router-dom", async () => {
    const actual = await vi.importActual("react-router-dom");
    return {
        ...actual,
        useNavigate: () => mockNavigate,
    };
});

describe("RegisterView", () => {
    let queryClient: QueryClient;

    beforeEach(() => {
        vi.clearAllMocks();
        queryClient = new QueryClient({
            defaultOptions: {
                queries: { retry: false },
                mutations: { retry: false },
            },
        });
    });

    const renderRegisterView = (initialEntries: InitialEntry[] = ["/auth/register"]) => {
        return render(
            <QueryClientProvider client={queryClient}>
                <MemoryRouter initialEntries={initialEntries}>
                    <RegisterView />
                </MemoryRouter>
            </QueryClientProvider>,
        );
    };

    it("should render form elements correctly", () => {
        renderRegisterView();

        expect(screen.getByRole("heading", { name: /regístrate/i })).toBeInTheDocument();
        expect(screen.getByLabelText(/nombre/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/apellido/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/^contraseña$/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/repita contraseña/i)).toBeInTheDocument();
        expect(screen.getByRole("button", { name: /registrarse/i })).toBeInTheDocument();
        expect(screen.getByRole("link", { name: /login/i })).toBeInTheDocument();
        expect(screen.getByRole("link", { name: /recuperar contraseña/i })).toBeInTheDocument();
    });

    it("should display validation errors when mandatory fields are empty on submit", async () => {
        const { container } = renderRegisterView();
        const form = container.querySelector("form");

        if (form) {
            fireEvent.submit(form);
        }

        await waitFor(() => {
            expect(screen.getByText("El nombre es obligatorio")).toBeInTheDocument();
            expect(screen.getByText("El apellido es obligatorio")).toBeInTheDocument();
            expect(screen.getByText("El Email de registro es obligatorio")).toBeInTheDocument();
            expect(screen.getByText("La contraseña es obligatoria")).toBeInTheDocument();
            expect(screen.getByText("Repetir Password es obligatorio")).toBeInTheDocument();
        });

        expect(registerUser).not.toHaveBeenCalled();
    });

    it("should display validation error when passwords do not match", async () => {
        const { container } = renderRegisterView();

        fireEvent.change(screen.getByLabelText(/nombre/i), { target: { value: "Karina" } });
        fireEvent.change(screen.getByLabelText(/apellido/i), { target: { value: "Cepeda" } });
        fireEvent.change(screen.getByLabelText(/email/i), { target: { value: "kari@mail.com" } });
        fireEvent.change(screen.getByLabelText(/^contraseña$/i), { target: { value: "password123" } });
        fireEvent.change(screen.getByLabelText(/repita contraseña/i), { target: { value: "different123" } });

        const form = container.querySelector("form");
        if (form) {
            fireEvent.submit(form);
        }

        await waitFor(() => {
            expect(screen.getByText("Las contraseñas no son iguales")).toBeInTheDocument();
        });

        expect(registerUser).not.toHaveBeenCalled();
    });

    it("should display pattern validation errors for special characters in name and lastname", async () => {
        const { container } = renderRegisterView();

        const nameInput = screen.getByLabelText(/nombre/i);
        const lastnameInput = screen.getByLabelText(/apellido/i);

        fireEvent.change(nameInput, { target: { value: "John123!" } });
        fireEvent.blur(nameInput);

        fireEvent.change(lastnameInput, { target: { value: "Doe#$" } });
        fireEvent.blur(lastnameInput);

        const form = container.querySelector("form");
        if (form) {
            fireEvent.submit(form);
        }

        await waitFor(() => {
            expect(screen.getByText("El nombre no puede tener carácteres especiales")).toBeInTheDocument();
            expect(screen.getByText("El apellido no puede tener carácteres especiales")).toBeInTheDocument();
        });

        expect(registerUser).not.toHaveBeenCalled();
    });

    it("should submit form successfully, show toast message and navigate to login view", async () => {
        const createdUser = buildUser();
        vi.mocked(registerUser).mockResolvedValue(createdUser as never);

        const { container } = renderRegisterView();

        fireEvent.change(screen.getByLabelText(/nombre/i), { target: { value: "Karina" } });
        fireEvent.change(screen.getByLabelText(/apellido/i), { target: { value: "Cepeda" } });
        fireEvent.change(screen.getByLabelText(/email/i), { target: { value: "kari@mail.com" } });
        fireEvent.change(screen.getByLabelText(/^contraseña$/i), { target: { value: "password123" } });
        fireEvent.change(screen.getByLabelText(/repita contraseña/i), { target: { value: "password123" } });

        const form = container.querySelector("form");
        if (form) {
            fireEvent.submit(form);
        }

        await waitFor(() => {
            expect(registerUser).toHaveBeenCalledWith(
                expect.objectContaining({
                    name: "Karina",
                    lastname: "Cepeda",
                    email: "kari@mail.com",
                    password: "password123",
                    confirm_password: "password123",
                }),
                expect.anything(),
            );
            expect(toast.success).toHaveBeenCalledWith(`Usuario ${createdUser.name} creado con éxito`);
            expect(mockNavigate).toHaveBeenCalledWith("/auth/login");
        });
    });

    it("should show error toast when registration service fails", async () => {
        const errorMessage = "El email ya está registrado";
        vi.mocked(registerUser).mockRejectedValue(new Error(errorMessage));

        const { container } = renderRegisterView();

        fireEvent.change(screen.getByLabelText(/nombre/i), { target: { value: "Karina" } });
        fireEvent.change(screen.getByLabelText(/apellido/i), { target: { value: "Cepeda" } });
        fireEvent.change(screen.getByLabelText(/email/i), { target: { value: "kari@mail.com" } });
        fireEvent.change(screen.getByLabelText(/^contraseña$/i), { target: { value: "password123" } });
        fireEvent.change(screen.getByLabelText(/repita contraseña/i), { target: { value: "password123" } });

        const form = container.querySelector("form");
        if (form) {
            fireEvent.submit(form);
        }

        await waitFor(() => {
            expect(toast.error).toHaveBeenCalledWith(`Usuario no puede crearse; ${errorMessage}`);
        });
    });
});
