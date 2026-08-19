import { describe, it, expect, vi, beforeEach } from "vitest";
import api from "@/lib/axios";
import { registerUser, loginUser, getUser, forgotPassword, resetPassword } from "@/services/authService";
import type { DraftUser, LoginRequest, ForgotPasswordRequest, ResetPasswordBody } from "@/types/authType";
import { RoleList } from "@/schemas/authSchema";

vi.mock("@/lib/axios", () => ({
    default: {
        post: vi.fn(),
        get: vi.fn(),
    },
}));

describe("Auth Service", () => {
    beforeEach(() => {
        vi.clearAllMocks();
        localStorage.clear();
    });

    describe("registerUser", () => {
        const mockDraftUser: DraftUser = {
            name: "John",
            lastname: "Doe",
            email: "john@example.com",
            password: "password123",
            confirm_password: "password123",
        };

        it("should successfully register a user when response matches schema", async () => {
            const mockResponseData = {
                id: 1,
                name: "John",
                lastname: "Doe",
                email: "john@example.com",
                roles: [RoleList.ROLE_USER],
                createdAt: "2026-06-10T19:28:00.000Z",
                updatedAt: "2026-06-10T19:28:00.000Z",
            };

            vi.mocked(api.post).mockResolvedValueOnce({ data: mockResponseData });

            const result = await registerUser(mockDraftUser);

            expect(api.post).toHaveBeenCalledWith("/auth/register", mockDraftUser);
            expect(result).toEqual(mockResponseData);
        });

        it("should throw custom error message on Axios error response", async () => {
            const axiosError = {
                isAxiosError: true,
                response: {
                    data: { message: "El email ya está registrado" },
                },
            };

            vi.mocked(api.post).mockRejectedValueOnce(axiosError);

            await expect(registerUser(mockDraftUser)).rejects.toThrow("El email ya está registrado");
        });

        it("should return undefined when the error is not an Axios error", async () => {
            vi.mocked(api.post).mockRejectedValueOnce(new Error("Error cualquiera"));

            const result = await registerUser(mockDraftUser);

            expect(result).toBeUndefined();
        });

        it("should return undefined when Axios error has no response", async () => {
            const axiosError = {
                isAxiosError: true,
            };

            vi.mocked(api.post).mockRejectedValueOnce(axiosError);

            const result = await registerUser(mockDraftUser);

            expect(result).toBeUndefined();
        });
    });

    describe("loginUser", () => {
        const mockLoginData: LoginRequest = {
            email: "john@example.com",
            password: "password123",
        };

        const mockLoginResponse = {
            token: "fake-jwt-token",
            name: "John",
            lastname: "Doe",
            email: "john@example.com",
            roles: [RoleList.ROLE_ADMIN],
        };

        it("should login user and save details to localStorage", async () => {
            vi.mocked(api.post).mockResolvedValueOnce({ data: mockLoginResponse });

            const result = await loginUser(mockLoginData);

            expect(api.post).toHaveBeenCalledWith("/auth/login", mockLoginData);
            expect(result).toEqual(mockLoginResponse);

            expect(localStorage.getItem("auth_token")).toBe("fake-jwt-token");
            expect(localStorage.getItem("username")).toBe("John Doe");
            expect(localStorage.getItem("user_email")).toBe("john@example.com");
            expect(localStorage.getItem("user_roles")).toBe(JSON.stringify(["ROLE_ADMIN"]));
        });

        it("should throw fallback error message if server error has no message", async () => {
            const axiosError = {
                isAxiosError: true,
                response: {
                    data: {},
                },
            };

            vi.mocked(api.post).mockRejectedValueOnce(axiosError);

            await expect(loginUser(mockLoginData)).rejects.toThrow("Error desconocido en el servidor");
        });

        it("should return undefined when the error is not an Axios error", async () => {
            vi.mocked(api.post).mockRejectedValueOnce(new Error("Error cualquiera"));

            const result = await loginUser(mockLoginData);

            expect(result).toBeUndefined();
        });

        it("should return undefined when Axios error has no response", async () => {
            const axiosError = {
                isAxiosError: true,
            };

            vi.mocked(api.post).mockRejectedValueOnce(axiosError);

            const result = await loginUser(mockLoginData);

            expect(result).toBeUndefined();
        });
    });

    describe("getUser", () => {
        it("should return user data when fetched successfully", async () => {
            const mockUserData = {
                id: 1,
                name: "John",
                lastname: "Doe",
                email: "john@example.com",
                roles: [RoleList.ROLE_USER],
                createdAt: "2026-06-10T19:28:00.000Z",
                updatedAt: "2026-06-10T19:28:00.000Z",
            };

            vi.mocked(api.get).mockResolvedValueOnce({ data: mockUserData });

            const result = await getUser();

            expect(api.get).toHaveBeenCalledWith("/auth/user");
            expect(result).toEqual(mockUserData);
        });

        it("should return undefined when the error is not an Axios error", async () => {
            vi.mocked(api.get).mockRejectedValueOnce(new Error("Error cualquiera"));

            const result = await getUser();

            expect(result).toBeUndefined();
        });

        it("should return undefined when Axios error has no response", async () => {
            const axiosError = {
                isAxiosError: true,
            };

            vi.mocked(api.get).mockRejectedValueOnce(axiosError);

            const result = await getUser();

            expect(result).toBeUndefined();
        });
    });

    describe("forgotPassword", () => {
        const mockData: ForgotPasswordRequest = { email: "john@example.com" };

        it("should call api.post with correct params", async () => {
            vi.mocked(api.post).mockResolvedValueOnce({ data: "OK" });

            await forgotPassword(mockData);

            expect(api.post).toHaveBeenCalledWith("/auth/forgot-password", mockData);
        });

        it("should return undefined when the error is not an Axios error", async () => {
            vi.mocked(api.post).mockRejectedValueOnce(new Error("Error cualquiera"));

            const result = await forgotPassword(mockData);

            expect(result).toBeUndefined();
        });

        it("should return undefined when Axios error has no response", async () => {
            const axiosError = {
                isAxiosError: true,
            };

            vi.mocked(api.post).mockRejectedValueOnce(axiosError);

            const result = await forgotPassword(mockData);

            expect(result).toBeUndefined();
        });
    });

    describe("resetPassword", () => {
        const mockData: ResetPasswordBody = {
            password: "newpassword123",
            token: "reset-token",
        };

        it("should return response data on success", async () => {
            const mockResponse = { message: "Contraseña actualizada correctamente" };
            vi.mocked(api.post).mockResolvedValueOnce({ data: mockResponse });

            const result = await resetPassword(mockData);

            expect(api.post).toHaveBeenCalledWith("/auth/reset-password", mockData);
            expect(result).toEqual(mockResponse);
        });

        it("should return undefined when the error is not an Axios error", async () => {
            vi.mocked(api.post).mockRejectedValueOnce(new Error("Error cualquiera"));

            const result = await resetPassword(mockData);

            expect(result).toBeUndefined();
        });

        it("should return undefined when Axios error has no response", async () => {
            const axiosError = {
                isAxiosError: true,
            };

            vi.mocked(api.post).mockRejectedValueOnce(axiosError);

            const result = await resetPassword(mockData);

            expect(result).toBeUndefined();
        });
    });
});
