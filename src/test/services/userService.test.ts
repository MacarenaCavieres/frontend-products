import { describe, it, expect, vi, beforeEach } from "vitest";
import api from "@/lib/axios";
import { getUsers, assignSupervisor, removeUser } from "@/services/userService";
import { RoleList } from "@/schemas/authSchema";
import type { User } from "@/types/authType";
import { buildUser } from "../helpers/helper";

// Mock de Axios
vi.mock("@/lib/axios", () => ({
    default: {
        get: vi.fn(),
        post: vi.fn(),
        delete: vi.fn(),
    },
}));

describe("User Service", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    // Mock compatible con userSchema
    const mockUser: User = buildUser();

    describe("getUsers", () => {
        it("should return a list of users when response matches userSchemaCollection", async () => {
            const mockUsersList = [mockUser];
            vi.mocked(api.get).mockResolvedValueOnce({ data: mockUsersList });

            const result = await getUsers();

            expect(api.get).toHaveBeenCalledWith("/auth/users");
            expect(result).toEqual(mockUsersList);
        });

        it("should throw custom error message on Axios error response", async () => {
            const axiosError = {
                isAxiosError: true,
                response: {
                    data: { message: "No autorizado" },
                },
            };

            vi.mocked(api.get).mockRejectedValueOnce(axiosError);

            await expect(getUsers()).rejects.toThrow("No autorizado");
        });

        it("should throw fallback error message if server error has no message", async () => {
            const axiosError = {
                isAxiosError: true,
                response: {
                    data: {},
                },
            };

            vi.mocked(api.get).mockRejectedValueOnce(axiosError);

            await expect(getUsers()).rejects.toThrow("Error desconocido en el servidor");
        });
    });

    describe("assignSupervisor", () => {
        it("should successfully assign supervisor role and return updated user", async () => {
            const userId = 1;
            const updatedUser: User = {
                ...mockUser,
                roles: [RoleList.ROLE_USER, RoleList.ROLE_SUPERVISOR],
            };

            vi.mocked(api.post).mockResolvedValueOnce({ data: updatedUser });

            const result = await assignSupervisor(userId);

            expect(api.post).toHaveBeenCalledWith(`/auth/users/${userId}/assign-supervisor`);
            expect(result).toEqual(updatedUser);
        });

        it("should throw custom error message on Axios error response", async () => {
            const userId = 999;
            const axiosError = {
                isAxiosError: true,
                response: {
                    data: { message: "Usuario no encontrado" },
                },
            };

            vi.mocked(api.post).mockRejectedValueOnce(axiosError);

            await expect(assignSupervisor(userId)).rejects.toThrow("Usuario no encontrado");
        });
    });

    describe("removeUser", () => {
        it("should successfully remove user and return response data", async () => {
            const userId = 1;
            const mockResponse = "Usuario eliminado correctamente";

            vi.mocked(api.delete).mockResolvedValueOnce({ data: mockResponse });

            const result = await removeUser(userId);

            expect(api.delete).toHaveBeenCalledWith(`/auth/users/${userId}`);
            expect(result).toBe(mockResponse);
        });

        it("should throw custom error message on Axios error response during removal", async () => {
            const userId = 1;
            const axiosError = {
                isAxiosError: true,
                response: {
                    data: { message: "No se puede eliminar este usuario" },
                },
            };

            vi.mocked(api.delete).mockRejectedValueOnce(axiosError);

            await expect(removeUser(userId)).rejects.toThrow("No se puede eliminar este usuario");
        });
    });
});
