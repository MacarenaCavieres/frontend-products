import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";
import { RoleList } from "@/schemas/authSchema";
import {
    LucideHouse,
    LucideShoppingBag,
    LucideShoppingCart,
    LucideUser,
    LucideUserRoundCog,
    PackageOpen,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";

function Header() {
    const { state } = useCart();
    const numOfArticles = state.cart.reduce((total, item) => item.quantity + total, 0);

    const [triggerBounce, setTriggerBounce] = useState(false);
    const prevCountRef = useRef(numOfArticles);
    const { pathname } = useLocation();

    const { logout, username, roles } = useAuth();
    const ulLiClass = ({ isActive }: { isActive: boolean }) =>
        `flex gap-1 items-center text-xl ${isActive ? "text-[#FF653F] font-bold" : "text-[#9A8678] hover:text-yellow-600"}`;

    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    useEffect(() => {
        if (numOfArticles > prevCountRef.current && pathname !== "/products/cart") {
            setTriggerBounce(true);

            const bounceTimeout = setTimeout(() => setTriggerBounce(false), 500);

            return () => {
                clearTimeout(bounceTimeout);
            };
        } else if (numOfArticles > prevCountRef.current) {
            setTriggerBounce(true);
            const bounceTimeout = setTimeout(() => setTriggerBounce(false), 500);
            return () => clearTimeout(bounceTimeout);
        }

        prevCountRef.current = numOfArticles;
    }, [numOfArticles, pathname]);

    return (
        <header>
            <nav className="w-full flex justify-end mt-10">
                <ul className="flex gap-5 mr-10 items-center">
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
                    <div className="relative">
                        <NavLink to="/products/cart" className={ulLiClass}>
                            <LucideShoppingCart size={16} />
                            <span className="relative">
                                Carrito
                                {numOfArticles > 0 && (
                                    <span
                                        className={`absolute top-1/5 -translate-y-1/2 right-0 flex h-5 w-5 items-center justify-center rounded-full bg-[#FF653F] text-[10px] font-bold text-white transition-transform ${triggerBounce ? "scale-125 duration-150" : "scale-100"}`}
                                    >
                                        {numOfArticles}
                                    </span>
                                )}
                            </span>
                        </NavLink>
                    </div>
                    <div className="relative">
                        <NavLink to="/my-purchases" className={ulLiClass}>
                            <LucideShoppingBag size={16} />
                            <span className="relative pr-5">
                                Mis Compras
                                {numOfArticles > 0 && (
                                    <span
                                        className={`absolute top-1/5 -translate-y-1/2 right-0 flex h-5 w-5 items-center justify-center rounded-full bg-[#FF653F] text-[10px] font-bold text-white transition-transform ${triggerBounce ? "scale-125 duration-150" : "scale-100"}`}
                                    >
                                        {numOfArticles}
                                    </span>
                                )}
                            </span>
                        </NavLink>
                    </div>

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
