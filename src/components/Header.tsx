import { useQueryClient } from "@tanstack/react-query";
import { LucideHouse, LucideUser, PackageOpen } from "lucide-react";
import { Navigate, NavLink } from "react-router-dom";
import { useAuth } from "./hook/useAuth";

function Header() {
    const { data } = useAuth();

    const ulLiClass = ({ isActive }: { isActive: boolean }) =>
        `flex gap-1 items-center text-xl ${isActive ? "text-[#FF653F] font-bold" : "text-[#9A8678] hover:text-yellow-600"}`;

    const roles = localStorage.getItem("userRoles");
    console.log(roles);
    const queryClient = useQueryClient();

    const handleLogout = () => {
        localStorage.removeItem("auth_token");
        queryClient.invalidateQueries({ queryKey: ["user"] });
    };

    // if (isLoading) return "Cargando...";
    // if (isError) return <Navigate to="/404" />;
    if (data)
        return (
            <header>
                <nav className="max-w-11/12 flex justify-end mt-10">
                    <ul className="flex gap-5 mr-10">
                        {data.name ? (
                            <div className="flex gap-1 items-center text-[#EAE0CF] font-bold bg-slate-900 p-3 rounded-xl">
                                <LucideUser size={16} />
                                {data.name} {data.lastname}
                            </div>
                        ) : (
                            <NavLink to="/auth/login" className={ulLiClass}>
                                <LucideUser size={16} />
                                Inicio Sesión
                            </NavLink>
                        )}
                        <NavLink to="/" className={ulLiClass}>
                            <LucideHouse size={16} />
                            Inicio
                        </NavLink>
                        <NavLink to="/inventory" className={ulLiClass}>
                            <PackageOpen size={16} />
                            Inventario
                        </NavLink>
                        {data.name && (
                            <button
                                className="flex gap-1 items-center text-[#EAE0CF] font-bold bg-slate-900 p-3 rounded-xl cursor-pointer"
                                onClick={handleLogout}
                            >
                                <LucideUser size={16} />
                                <p>Cerrar Sesión</p>
                            </button>
                        )}
                    </ul>
                </nav>
            </header>
        );
}
export default Header;
