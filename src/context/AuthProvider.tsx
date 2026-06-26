import { getUser } from "@/services/authService";
import type { User } from "@/types/authType";
import { useEffect, useState, type ReactNode } from "react";
import { AuthContext } from "./AuthContext";
import type { RoleList } from "@/schemas/authSchema";

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    const logout = () => {
        localStorage.removeItem("auth_token");
        localStorage.removeItem("user_roles");
        localStorage.removeItem("username");
        localStorage.removeItem("user_email");
        setUser(null);
        setLoading(false);
    };

    useEffect(() => {
        const initializeAuth = async () => {
            const token = localStorage.getItem("auth_token");
            const savedRoles = localStorage.getItem("user_roles");

            if (token && savedRoles) {
                try {
                    const userData = await getUser();
                    if (userData) {
                        setUser(userData);
                    } else {
                        logout();
                    }
                } catch (error) {
                    console.log("Token inválido o expirado", error);
                    logout();
                }
            }
            setLoading(false);
        };
        initializeAuth();
    }, []);

    const login = async (token: string, roles: string[]) => {
        setLoading(true);
        localStorage.setItem("auth_token", token);
        localStorage.setItem("user_roles", JSON.stringify(roles));

        try {
            const userData = await getUser();
            if (userData) setUser(userData);
        } catch (error) {
            console.log("Token inválido o expirado", error);
            logout();
        } finally {
            setLoading(false);
        }
    };

    const roles: RoleList[] = JSON.parse(localStorage.getItem("user_roles") ?? "[]");
    const username = localStorage.getItem("username");
    const token = localStorage.getItem("auth_token");

    return (
        <AuthContext.Provider value={{ user, loading, login, logout, roles, username, token }}>
            {children}
        </AuthContext.Provider>
    );
}
