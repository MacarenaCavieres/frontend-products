import { useAuth } from "@/hooks/useAuth";
import { RoleList } from "@/schemas/authSchema";
import type { CartItem } from "@/types/productType";
import { LucideHouse, LucideShoppingCart, LucideUser, LucideUserRoundCog, PackageOpen } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import type { CartActions } from "../reducers/cart-reducer";

type Props = {
    cart: CartItem[];
    dispatch: React.ActionDispatch<[action: CartActions]>;
};

function Header({ cart, dispatch }: Props) {
    const { logout, username, roles } = useAuth();
    const ulLiClass = ({ isActive }: { isActive: boolean }) =>
        `flex gap-1 items-center text-xl ${isActive ? "text-[#FF653F] font-bold" : "text-[#9A8678] hover:text-yellow-600"}`;

    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    return (
        <header>
            <nav className="max-w-11/12 flex justify-end mt-10">
                <ul className="flex gap-5 mr-10">
                    {username ? (
                        <div className="flex gap-1 items-center text-[#EAE0CF] font-bold bg-slate-900 p-3 rounded-xl">
                            <LucideUser size={16} />
                            {username}
                        </div>
                    ) : (
                        <NavLink to="/auth/login" className={ulLiClass}>
                            <LucideUser size={16} />
                            Iniciar Sesión
                        </NavLink>
                    )}
                    <NavLink to="/" className={ulLiClass}>
                        <LucideHouse size={16} />
                        Inicio
                    </NavLink>
                    {roles.includes(RoleList.ROLE_ADMIN) ? (
                        <>
                            <NavLink to="/inventory" className={ulLiClass}>
                                <PackageOpen size={16} />
                                Inventario
                            </NavLink>
                            <NavLink to="/users" className={ulLiClass}>
                                <LucideUserRoundCog size={16} />
                                Usuarios
                            </NavLink>
                        </>
                    ) : (
                        roles.includes(RoleList.ROLE_SUPERVISOR) && (
                            <NavLink to="/inventory" className={ulLiClass}>
                                <PackageOpen size={16} />
                                Inventario
                            </NavLink>
                        )
                    )}
                    <NavLink to="/products/cart" className={ulLiClass}>
                        <LucideShoppingCart size={16} />
                        Carrito
                    </NavLink>

                    {username && (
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
