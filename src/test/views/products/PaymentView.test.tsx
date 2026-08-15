import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, type Mock } from "vitest";
import { useMutation, type UseMutationResult } from "@tanstack/react-query";
import { useCart } from "@/hooks/useCart";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import type { PaymentRequestAPI, PaymentResponseAPI } from "@/types/paymentType";
import PaymentView from "@/views/products/PaymentView";
import { buildPayment } from "@/test/helpers/helper";

vi.mock("@tanstack/react-query", () => ({
    useMutation: vi.fn(),
}));

vi.mock("@/hooks/useCart", () => ({
    useCart: vi.fn(),
}));

vi.mock("react-toastify", () => ({
    toast: {
        success: vi.fn(),
        error: vi.fn(),
    },
}));

vi.mock("react-router-dom", () => ({
    useNavigate: vi.fn(),
}));

type CreatePaymentMutationResult = UseMutationResult<PaymentResponseAPI, Error, PaymentRequestAPI, unknown>;

describe("PaymentView Component", () => {
    const mockNavigate = vi.fn();
    const mockDispatch = vi.fn();
    const mockMutate = vi.fn();

    const mockCartState = {
        cart: [
            { id: 1, name: "Producto 1", price: 100, quantity: 2 },
            { id: 2, name: "Producto 2", price: 50, quantity: 1 },
        ],
        deliveryAddress: { address: "Av. Siempre Viva 742" },
    };

    beforeEach(() => {
        vi.clearAllMocks();

        (useNavigate as Mock).mockReturnValue(mockNavigate);

        (useCart as Mock).mockReturnValue({
            state: mockCartState,
            total: 250,
            dispatch: mockDispatch,
        });

        (useMutation as Mock).mockReturnValue({
            mutate: mockMutate,
            isPending: false,
        } as Partial<CreatePaymentMutationResult>);
    });

    it("should render the payment form correctly", () => {
        render(<PaymentView />);

        expect(screen.getByRole("heading", { name: /simular pago con tarjeta/i })).toBeInTheDocument();
        expect(screen.getByLabelText(/nombre en la tarjeta/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/número de tarjeta/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/vencimiento/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/cvv/i)).toBeInTheDocument();
        expect(screen.getByRole("button", { name: /pagar ahora/i })).toBeInTheDocument();
    });

    it("should display validation errors when required fields are empty", async () => {
        render(<PaymentView />);

        const submitButton = screen.getByRole("button", { name: /pagar ahora/i });
        fireEvent.click(submitButton);

        expect(await screen.findByText("El nombre es obligatorio")).toBeInTheDocument();
        expect(await screen.findByText("El número de tarjeta es obligatorio")).toBeInTheDocument();
        expect(await screen.findAllByText("Obligatorio")).toHaveLength(2);
        expect(mockMutate).not.toHaveBeenCalled();
    });

    it("should display validation errors when field formats are invalid", async () => {
        render(<PaymentView />);

        fireEvent.change(screen.getByLabelText(/nombre en la tarjeta/i), { target: { value: "Juan Pérez" } });
        fireEvent.change(screen.getByLabelText(/número de tarjeta/i), { target: { value: "123" } });
        fireEvent.change(screen.getByLabelText(/vencimiento/i), { target: { value: "99/99" } });
        fireEvent.change(screen.getByLabelText(/cvv/i), { target: { value: "AB" } });

        fireEvent.click(screen.getByRole("button", { name: /pagar ahora/i }));

        expect(await screen.findByText("Formato de tarjeta no válido")).toBeInTheDocument();
        expect(await screen.findByText("Formato MM/AA")).toBeInTheDocument();
        expect(await screen.findByText("3 o 4 dígitos")).toBeInTheDocument();
        expect(mockMutate).not.toHaveBeenCalled();
    });

    it("should execute the mutation with correct payload structure when form is valid", async () => {
        render(<PaymentView />);

        fireEvent.change(screen.getByLabelText(/nombre en la tarjeta/i), { target: { value: "Juan Pérez" } });
        fireEvent.change(screen.getByLabelText(/número de tarjeta/i), { target: { value: "4557000000000000" } });
        fireEvent.change(screen.getByLabelText(/vencimiento/i), { target: { value: "12/28" } });
        fireEvent.change(screen.getByLabelText(/cvv/i), { target: { value: "123" } });

        fireEvent.click(screen.getByRole("button", { name: /pagar ahora/i }));

        await waitFor(() => {
            expect(mockMutate).toHaveBeenCalledTimes(1);
            expect(mockMutate).toHaveBeenCalledWith({
                amount: 250,
                address: "Av. Siempre Viva 742",
                items: [
                    { productId: 1, quantity: 2, priceAtPurchase: 100 },
                    { productId: 2, quantity: 1, priceAtPurchase: 50 },
                ],
            });
        });
    });

    it("should set address to 'Retiro en sucursal' when delivery address is null", async () => {
        (useCart as Mock).mockReturnValue({
            state: { ...mockCartState, deliveryAddress: null },
            total: 250,
            dispatch: mockDispatch,
        });

        render(<PaymentView />);

        fireEvent.change(screen.getByLabelText(/nombre en la tarjeta/i), { target: { value: "Juan Pérez" } });
        fireEvent.change(screen.getByLabelText(/número de tarjeta/i), { target: { value: "4557000000000000" } });
        fireEvent.change(screen.getByLabelText(/vencimiento/i), { target: { value: "12/28" } });
        fireEvent.change(screen.getByLabelText(/cvv/i), { target: { value: "123" } });

        fireEvent.click(screen.getByRole("button", { name: /pagar ahora/i }));

        await waitFor(() => {
            expect(mockMutate).toHaveBeenCalledWith(
                expect.objectContaining({
                    address: "Retiro en sucursal",
                }),
            );
        });
    });

    it("should handle mutation onSuccess callback correctly", () => {
        let onSuccessCallback: ((response: PaymentResponseAPI) => void) | undefined;

        (useMutation as Mock).mockImplementation((options: { onSuccess?: (response: PaymentResponseAPI) => void }) => {
            onSuccessCallback = options.onSuccess;
            return { mutate: mockMutate, isPending: false } as Partial<CreatePaymentMutationResult>;
        });

        render(<PaymentView />);

        if (onSuccessCallback) {
            onSuccessCallback(buildPayment());
        }

        expect(toast.success).toHaveBeenCalledWith("Pago generado correctamente");
        expect(mockDispatch).toHaveBeenCalledWith({
            type: "set-payment-summary",
            payload: { payment: buildPayment() },
        });
        expect(mockDispatch).toHaveBeenCalledWith({ type: "empty-cart" });
        expect(mockNavigate).toHaveBeenCalledWith("/payment-summary", {
            state: { fromPayment: true },
            replace: true,
        });
    });

    it("should handle mutation onError callback correctly", () => {
        let onErrorCallback: ((error: Error) => void) | undefined;

        (useMutation as Mock).mockImplementation((options: { onError?: (error: Error) => void }) => {
            onErrorCallback = options.onError;
            return { mutate: mockMutate, isPending: false } as Partial<CreatePaymentMutationResult>;
        });

        render(<PaymentView />);

        const mockError = new Error("Fondos insuficientes");

        if (onErrorCallback) {
            onErrorCallback(mockError);
        }

        expect(toast.error).toHaveBeenCalledWith("Ha habido un error al generar el pago; Fondos insuficientes");
    });

    it("should disable submit button and render loading spinner when isPending is true", () => {
        (useMutation as Mock).mockReturnValue({
            mutate: mockMutate,
            isPending: true,
        } as Partial<CreatePaymentMutationResult>);

        render(<PaymentView />);

        const submitButton = screen.getByRole("button");
        expect(submitButton).toBeDisabled();
        expect(screen.queryByText("Pagar Ahora")).not.toBeInTheDocument();
    });
});
