import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { forgotPassword } from "@/services/authService";
import { toast } from "react-toastify";
import ForgotPasswordView from "@/views/auth/ForgotPasswordView";

vi.mock("@/services/authService", () => ({
    forgotPassword: vi.fn(),
}));

vi.mock("react-toastify", () => ({
    toast: {
        success: vi.fn(),
        error: vi.fn(),
    },
}));

describe("ForgotPasswordView", () => {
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

    const renderForgotPasswordView = () => {
        return render(
            <QueryClientProvider client={queryClient}>
                <MemoryRouter>
                    <ForgotPasswordView />
                </MemoryRouter>
            </QueryClientProvider>,
        );
    };

    it("should render the form elements correctly", () => {
        renderForgotPasswordView();

        expect(screen.getByRole("heading", { name: /recupere su contraseña/i })).toBeInTheDocument();
        expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
        expect(screen.getByRole("button", { name: /enviar email/i })).toBeInTheDocument();
        expect(screen.getByRole("link", { name: /login/i })).toBeInTheDocument();
        expect(screen.getByRole("link", { name: /registrarse/i })).toBeInTheDocument();
    });

    it("should display a validation error message when email field is empty on submit", async () => {
        renderForgotPasswordView();

        const submitButton = screen.getByRole("button", { name: /enviar email/i });
        fireEvent.click(submitButton);

        await waitFor(() => {
            expect(screen.getByText("El Email de registro es obligatorio")).toBeInTheDocument();
        });
        expect(forgotPassword).not.toHaveBeenCalled();
    });

    it("should display a validation error message when an invalid email is entered", async () => {
        renderForgotPasswordView();

        const emailInput = screen.getByLabelText(/email/i);
        fireEvent.change(emailInput, { target: { value: "invalid-email" } });

        const submitButton = screen.getByRole("button", { name: /enviar email/i });
        fireEvent.click(submitButton);

        await waitFor(() => {
            expect(screen.getByText("E-mail no válido")).toBeInTheDocument();
        });
        expect(forgotPassword).not.toHaveBeenCalled();
    });

    it("should call forgotPassword service and show success toast when form submission succeeds", async () => {
        vi.mocked(forgotPassword).mockResolvedValue({ message: "OK" } as never);

        renderForgotPasswordView();

        const emailInput = screen.getByLabelText(/email/i) as HTMLInputElement;
        fireEvent.change(emailInput, { target: { value: "kari@mail.com" } });

        const submitButton = screen.getByRole("button", { name: /enviar email/i });
        fireEvent.click(submitButton);

        await waitFor(() => {
            expect(forgotPassword).toHaveBeenCalledWith(
                expect.objectContaining({ email: "kari@mail.com" }),
                expect.anything(),
            );
            expect(toast.success).toHaveBeenCalledWith("Email enviado");
            expect(emailInput.value).toBe("");
        });
    });

    it("should show error toast when forgotPassword service mutation fails", async () => {
        const errorMessage = "Usuario no encontrado";
        vi.mocked(forgotPassword).mockRejectedValue(new Error(errorMessage));

        renderForgotPasswordView();

        const emailInput = screen.getByLabelText(/email/i);
        fireEvent.change(emailInput, { target: { value: "nonexistent@mail.com" } });

        const submitButton = screen.getByRole("button", { name: /enviar email/i });
        fireEvent.click(submitButton);

        await waitFor(() => {
            expect(forgotPassword).toHaveBeenCalledWith(
                expect.objectContaining({ email: "nonexistent@mail.com" }),
                expect.anything(),
            );
            expect(toast.error).toHaveBeenCalledWith(`Hubo un error; ${errorMessage}`);
        });
    });
});
