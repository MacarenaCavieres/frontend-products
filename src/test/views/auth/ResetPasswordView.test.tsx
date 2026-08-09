import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter, type InitialEntry } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { resetPassword } from "@/services/authService";
import { toast } from "react-toastify";
import ResetPasswordView from "@/views/auth/ResetPasswordView";

vi.mock("@/services/authService", () => ({
    resetPassword: vi.fn(),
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

describe("ResetPasswordView", () => {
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

    const renderResetPasswordView = (
        initialEntries: InitialEntry[] = ["/auth/reset-password?token=token-test-123"],
    ) => {
        return render(
            <QueryClientProvider client={queryClient}>
                <MemoryRouter initialEntries={initialEntries}>
                    <ResetPasswordView />
                </MemoryRouter>
            </QueryClientProvider>,
        );
    };

    it("should render form elements correctly", () => {
        renderResetPasswordView();

        expect(screen.getByRole("heading", { name: /restablecer contraseña/i })).toBeInTheDocument();
        expect(screen.getByLabelText(/ingrese su nueva contraseña/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/repita contraseña/i)).toBeInTheDocument();
        expect(screen.getByRole("button", { name: /restablecer/i })).toBeInTheDocument();
        expect(screen.getByRole("link", { name: /login/i })).toBeInTheDocument();
        expect(screen.getByRole("link", { name: /registrarse/i })).toBeInTheDocument();
    });

    it("should show validation errors when form fields are empty on submit", async () => {
        const { container } = renderResetPasswordView();
        const form = container.querySelector("form");

        if (form) {
            fireEvent.submit(form);
        }

        await waitFor(() => {
            expect(screen.getByText("La contraseña es obligatoria")).toBeInTheDocument();
            expect(screen.getByText("Repetir Password es obligatorio")).toBeInTheDocument();
        });

        expect(resetPassword).not.toHaveBeenCalled();
    });

    it("should show validation error when password length is less than 8 characters", async () => {
        const { container } = renderResetPasswordView();

        const passwordInput = screen.getByLabelText(/ingrese su nueva contraseña/i);
        const confirmPasswordInput = screen.getByLabelText(/repita contraseña/i);

        fireEvent.change(passwordInput, { target: { value: "12345" } });
        fireEvent.blur(passwordInput);

        fireEvent.change(confirmPasswordInput, { target: { value: "12345" } });
        fireEvent.blur(confirmPasswordInput);

        const form = container.querySelector("form");
        if (form) {
            fireEvent.submit(form);
        }

        await waitFor(() => {
            expect(screen.getByText("La contraseña no puede tener menos de 8 caracteres")).toBeInTheDocument();
        });

        expect(resetPassword).not.toHaveBeenCalled();
    });

    it("should show validation error when passwords do not match", async () => {
        const { container } = renderResetPasswordView();

        fireEvent.change(screen.getByLabelText(/ingrese su nueva contraseña/i), {
            target: { value: "password123" },
        });
        fireEvent.change(screen.getByLabelText(/repita contraseña/i), {
            target: { value: "different123" },
        });

        const form = container.querySelector("form");
        if (form) {
            fireEvent.submit(form);
        }

        await waitFor(() => {
            expect(screen.getByText("Las contraseñas no son iguales")).toBeInTheDocument();
        });

        expect(resetPassword).not.toHaveBeenCalled();
    });

    it("should submit new password with token extracted from URL, show toast and navigate to login", async () => {
        const successResponse = "Contraseña restablecida correctamente";
        vi.mocked(resetPassword).mockResolvedValue(successResponse as never);

        const { container } = renderResetPasswordView(["/auth/reset-password?token=secret-token-999"]);

        fireEvent.change(screen.getByLabelText(/ingrese su nueva contraseña/i), {
            target: { value: "newPassword123" },
        });
        fireEvent.change(screen.getByLabelText(/repita contraseña/i), {
            target: { value: "newPassword123" },
        });

        const form = container.querySelector("form");
        if (form) {
            fireEvent.submit(form);
        }

        await waitFor(() => {
            expect(resetPassword).toHaveBeenCalledWith(
                expect.objectContaining({
                    password: "newPassword123",
                    token: "secret-token-999",
                }),
                expect.anything(),
            );
            expect(toast.success).toHaveBeenCalledWith(`${successResponse}; Inicie sesión`);
            expect(mockNavigate).toHaveBeenCalledWith("/auth/login");
        });
    });

    it("should display error toast message when resetPassword service fails", async () => {
        const errorMessage = "Token inválido o expirado";
        vi.mocked(resetPassword).mockRejectedValue(new Error(errorMessage));

        const { container } = renderResetPasswordView();

        fireEvent.change(screen.getByLabelText(/ingrese su nueva contraseña/i), {
            target: { value: "newPassword123" },
        });
        fireEvent.change(screen.getByLabelText(/repita contraseña/i), {
            target: { value: "newPassword123" },
        });

        const form = container.querySelector("form");
        if (form) {
            fireEvent.submit(form);
        }

        await waitFor(() => {
            expect(toast.error).toHaveBeenCalledWith(`Hubo un error; ${errorMessage}`);
        });
    });
});
