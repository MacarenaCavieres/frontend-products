import { describe, it, expect, vi, beforeEach } from "vitest";
import api from "@/lib/axios";
import { createPayment, getAllPayments, getPaymentDetail } from "@/services/paymentService";
import type { PaymentRequestAPI } from "@/types/paymentType";
import { buildPayment } from "../helpers/helper";

vi.mock("@/lib/axios", () => ({
    default: {
        post: vi.fn(),
        get: vi.fn(),
    },
}));

describe("Payment Service", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    const mockPaymentRequest: PaymentRequestAPI = {
        amount: 100,
        address: "Av. Siempre Viva 742",
        items: [],
    } as unknown as PaymentRequestAPI;

    describe("createPayment", () => {
        it("should successfully create a payment when response matches schema", async () => {
            vi.mocked(api.post).mockResolvedValueOnce({ data: buildPayment() });

            const result = await createPayment(mockPaymentRequest);

            expect(api.post).toHaveBeenCalledWith("/api/payments", mockPaymentRequest);
            expect(result).toEqual(buildPayment());
        });

        it("should throw custom error message on Axios error response", async () => {
            const axiosError = {
                isAxiosError: true,
                response: {
                    data: { message: "Fondos insuficientes" },
                },
            };

            vi.mocked(api.post).mockRejectedValueOnce(axiosError);

            await expect(createPayment(mockPaymentRequest)).rejects.toThrow("Fondos insuficientes");
        });

        it("should throw fallback error message if server error has no message", async () => {
            const axiosError = {
                isAxiosError: true,
                response: {
                    data: {},
                },
            };

            vi.mocked(api.post).mockRejectedValueOnce(axiosError);

            await expect(createPayment(mockPaymentRequest)).rejects.toThrow("Error desconocido en el servidor");
        });
    });

    describe("getAllPayments", () => {
        it("should return a list of payments when response matches schema", async () => {
            const mockPaymentsList = [
                {
                    id: 1,
                    amount: 18897,
                    address: "Alameda 12",
                    createdAt: "2026-07-22T22:19:00.000Z",
                },
            ];

            vi.mocked(api.get).mockResolvedValueOnce({ data: mockPaymentsList });

            const result = await getAllPayments();

            expect(api.get).toHaveBeenCalledWith("/api/payments");
            expect(result).toEqual(mockPaymentsList);
        });

        it("should throw custom error message on Axios error response", async () => {
            const axiosError = {
                isAxiosError: true,
                response: {
                    data: { message: "Error al obtener los pagos" },
                },
            };

            vi.mocked(api.get).mockRejectedValueOnce(axiosError);

            await expect(getAllPayments()).rejects.toThrow("Error al obtener los pagos");
        });
    });

    describe("getPaymentDetail", () => {
        it("should return payment details for a given ID", async () => {
            const paymentId = "1";
            vi.mocked(api.get).mockResolvedValueOnce({ data: buildPayment() });

            const result = await getPaymentDetail(paymentId);

            expect(api.get).toHaveBeenCalledWith(`/api/payments/${paymentId}`);
            expect(result).toEqual(buildPayment());
        });

        it("should throw custom error message on Axios error response", async () => {
            const paymentId = "999";
            const axiosError = {
                isAxiosError: true,
                response: {
                    data: { message: "Pago no encontrado" },
                },
            };

            vi.mocked(api.get).mockRejectedValueOnce(axiosError);

            await expect(getPaymentDetail(paymentId)).rejects.toThrow("Pago no encontrado");
        });
    });
});
