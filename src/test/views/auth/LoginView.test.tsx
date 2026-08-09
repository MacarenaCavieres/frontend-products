import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter, type InitialEntry } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { loginUser } from "@/services/authService";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "react-toastify";
import { RoleList } from "@/schemas/authSchema";
import LoginView from "@/views/auth/LoginView";

vi.mock("@/services/authService", () => ({
    loginUser: vi.fn(),
}));

vi.mock("@/hooks/useAuth");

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

describe("LoginView", () => {
    let queryClient: QueryClient;
    const mockLogin = vi.fn();

    beforeEach(() => {
        vi.clearAllMocks();
        queryClient = new QueryClient({
            defaultOptions: {
                queries: { retry: false },
                mutations: { retry: false },
            },
        });

        vi.mocked(useAuth).mockReturnValue({
            user: null,
            loading: false,
            login: mockLogin,
            logout: vi.fn(),
            roles: [],
            username: null,
            token: null,
        });
    });

    const renderLoginView = (initialEntries: InitialEntry[] = ["/auth/login"]) => {
        return render(
            <QueryClientProvider client={queryClient}>
                <MemoryRouter initialEntries={initialEntries}>
                    <LoginView />
                </MemoryRouter>
            </QueryClientProvider>,
        );
    };

    it("should render form elements correctly", () => {
        renderLoginView();

        expect(screen.getByRole("heading", { name: /inicia sesión/i })).toBeInTheDocument();
        expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/contraseña/i)).toBeInTheDocument();
        expect(screen.getByRole("button", { name: /ingresar/i })).toBeInTheDocument();
        expect(screen.getByRole("link", { name: /regístrate/i })).toBeInTheDocument();
    });

    it("should show validation errors when form fields are invalid", async () => {
        const { container } = renderLoginView();

        const emailInput = screen.getByLabelText(/email/i);
        const passwordInput = screen.getByLabelText(/contraseña/i);
        const form = container.querySelector("form");

        fireEvent.change(emailInput, { target: { value: "email-invalido" } });
        fireEvent.blur(emailInput);

        fireEvent.change(passwordInput, { target: { value: "123" } });
        fireEvent.blur(passwordInput);

        if (form) {
            fireEvent.submit(form);
        }

        await waitFor(() => {
            expect(screen.getByText(/e-mail no válido/i)).toBeInTheDocument();
            expect(screen.getByText("La contraseña no puede tener menos de 8 caracteres")).toBeInTheDocument();
        });

        expect(loginUser).not.toHaveBeenCalled();
    });

    it("should show validation error when password field is empty on submit", async () => {
        renderLoginView();

        const submitButton = screen.getByRole("button", { name: /ingresar/i });
        fireEvent.click(submitButton);

        await waitFor(() => {
            expect(screen.getByText("La contraseña es obligatoria")).toBeInTheDocument();
        });

        expect(loginUser).not.toHaveBeenCalled();
    });

    it("should display redirection banner when coming from cart flow", () => {
        renderLoginView([
            {
                pathname: "/auth/login",
                state: { from: "/products/cart" },
            },
        ]);

        expect(screen.getByText(/inicie sesión para continuar con la compra/i)).toBeInTheDocument();
    });

    it("should process login and navigate to home page on successful submission", async () => {
        const mockLoginResponse = {
            token: "jwt-token-123",
            roles: [RoleList.ROLE_USER],
        };

        vi.mocked(loginUser).mockResolvedValue(mockLoginResponse as never);

        renderLoginView();

        fireEvent.change(screen.getByLabelText(/email/i), { target: { value: "kari@mail.com" } });
        fireEvent.change(screen.getByLabelText(/contraseña/i), { target: { value: "password123" } });
        fireEvent.click(screen.getByRole("button", { name: /ingresar/i }));

        await waitFor(() => {
            expect(loginUser).toHaveBeenCalledWith(
                expect.objectContaining({
                    email: "kari@mail.com",
                    password: "password123",
                }),
                expect.anything(),
            );
            expect(mockLogin).toHaveBeenCalledWith("jwt-token-123", [RoleList.ROLE_USER]);
            expect(toast.success).toHaveBeenCalledWith("Inicio de sesión exitoso");
            expect(mockNavigate).toHaveBeenCalledWith("/");
        });
    });

    it("should navigate to delivery page on successful login if coming from cart", async () => {
        const mockLoginResponse = {
            token: "jwt-token-123",
            roles: [RoleList.ROLE_USER],
        };

        vi.mocked(loginUser).mockResolvedValue(mockLoginResponse as never);

        renderLoginView([
            {
                pathname: "/auth/login",
                state: { from: "/products/cart" },
            },
        ]);

        fireEvent.change(screen.getByLabelText(/email/i), { target: { value: "kari@mail.com" } });
        fireEvent.change(screen.getByLabelText(/contraseña/i), { target: { value: "password123" } });
        fireEvent.click(screen.getByRole("button", { name: /ingresar/i }));

        await waitFor(() => {
            expect(mockNavigate).toHaveBeenCalledWith("/products/delivery");
        });
    });

    it("should show error toast when login service fails", async () => {
        const errorMessage = "Credenciales inválidas";
        vi.mocked(loginUser).mockRejectedValue(new Error(errorMessage));

        renderLoginView();

        fireEvent.change(screen.getByLabelText(/email/i), { target: { value: "kari@mail.com" } });
        fireEvent.change(screen.getByLabelText(/contraseña/i), { target: { value: "password123" } });
        fireEvent.click(screen.getByRole("button", { name: /ingresar/i }));

        await waitFor(() => {
            expect(toast.error).toHaveBeenCalledWith(`Hubo un error, intentelo mas tarde; ${errorMessage}`);
        });
    });
});
