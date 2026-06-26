import type { RoleList } from "@/schemas/authSchema";
import type { User } from "@/types/authType";
import { createContext } from "react";

interface AuthContextType {
    user: User | null;
    loading: boolean;
    login: (token: string, roles: string[]) => void;
    logout: () => void;
    roles: RoleList[];
    username: string | null;
    token: string | null;
}
export const AuthContext = createContext<AuthContextType | undefined>(undefined);
