import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { useAuth } from "@/hooks/useAuth";
import { getUser } from "@/services/authService";
import { RoleList } from "@/schemas/authSchema";
import type { User } from "@/types/authType";
import { AuthProvider } from "@/context/AuthProvider";

vi.mock("@/services/authService", () => ({
    getUser: vi.fn(),
}));

function TestConsumer() {
    const { user, loading, login, logout, roles, username, token } = useAuth();

    if (loading) return <div>Cargando...</div>;

    return (
        <div>
            <div data-testid="user">{user ? user.name : "No hay usuario"}</div>
            <div data-testid="username">{username ?? "Sin username local"}</div>
            <div data-testid="token">{token ?? "Sin token local"}</div>
            <div data-testid="roles">{JSON.stringify(roles)}</div>

            <button onClick={() => login("fake-token-123", [RoleList.ROLE_USER])}>Login</button>
            <button onClick={logout}>Logout</button>
        </div>
    );
}

describe("AuthProvider", () => {
    const mockUser: User = {
        id: 1,
        name: "Juan",
        lastname: "Perez",
        email: "juan@test.com",
        roles: [RoleList.ROLE_USER],
        createdAt: "2026-01-01T00:00:00.000Z",
        updatedAt: "2026-01-01T00:00:00.000Z",
    };

    beforeEach(() => {
        vi.clearAllMocks();
        localStorage.clear();
    });

    const renderAuthProvider = () => {
        return render(
            <AuthProvider>
                <TestConsumer />
            </AuthProvider>,
        );
    };

    it("It should initialize in an unauthenticated state when localStorage is empty", async () => {
        renderAuthProvider();

        await waitFor(() => {
            expect(screen.getByTestId("user")).toHaveTextContent("No hay usuario");
            expect(screen.getByTestId("username")).toHaveTextContent("Sin username local");
            expect(screen.getByTestId("token")).toHaveTextContent("Sin token local");
            expect(screen.getByTestId("roles")).toHaveTextContent("[]");
        });
    });

    it("It should load the user data if a token and roles exist in localStorage", async () => {
        localStorage.setItem("auth_token", "jwt-token-existente");
        localStorage.setItem("user_roles", JSON.stringify([RoleList.ROLE_USER]));
        localStorage.setItem("username", "JuanPerez");

        vi.mocked(getUser).mockResolvedValue(mockUser);

        renderAuthProvider();

        expect(screen.getByText("Cargando...")).toBeInTheDocument();

        await waitFor(() => {
            expect(getUser).toHaveBeenCalledTimes(1);
            expect(screen.getByTestId("user")).toHaveTextContent("Juan");
            expect(screen.getByTestId("token")).toHaveTextContent("jwt-token-existente");
        });
    });

    it("It should execute logout and clear localStorage if getUser() fails during initialization", async () => {
        localStorage.setItem("auth_token", "jwt-expirado");
        localStorage.setItem("user_roles", JSON.stringify([RoleList.ROLE_USER]));

        vi.mocked(getUser).mockRejectedValue(new Error("Token expirado"));

        renderAuthProvider();

        await waitFor(() => {
            expect(localStorage.getItem("auth_token")).toBeNull();
            expect(screen.getByTestId("user")).toHaveTextContent("No hay usuario");
        });
    });

    it("You should store the token and roles in localStorage and retrieve the user upon calling login()", async () => {
        vi.mocked(getUser).mockResolvedValue(mockUser);

        renderAuthProvider();

        const loginBtn = screen.getByText("Login");
        fireEvent.click(loginBtn);

        await waitFor(() => {
            expect(localStorage.getItem("auth_token")).toBe("fake-token-123");
            expect(localStorage.getItem("user_roles")).toBe(JSON.stringify([RoleList.ROLE_USER]));
            expect(getUser).toHaveBeenCalledTimes(1);
            expect(screen.getByTestId("user")).toHaveTextContent("Juan");
        });
    });

    it("It should clear all of localStorage and reset the state upon calling logout()", async () => {
        localStorage.setItem("auth_token", "jwt-token");
        localStorage.setItem("user_roles", JSON.stringify([RoleList.ROLE_ADMIN]));
        localStorage.setItem("username", "JuanPerez");

        vi.mocked(getUser).mockResolvedValue(mockUser);

        renderAuthProvider();

        await waitFor(() => {
            expect(screen.getByTestId("user")).toHaveTextContent("Juan");
        });

        const logoutBtn = screen.getByText("Logout");
        fireEvent.click(logoutBtn);

        expect(localStorage.getItem("auth_token")).toBeNull();
        expect(localStorage.getItem("user_roles")).toBeNull();
        expect(localStorage.getItem("username")).toBeNull();
        expect(screen.getByTestId("user")).toHaveTextContent("No hay usuario");
    });
});
