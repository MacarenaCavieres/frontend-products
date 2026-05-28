import { LucideHouse, LucideUser, PackageOpen } from "lucide-react";
import { NavLink } from "react-router-dom";

function Header() {
    const ulLiClass = ({ isActive }: { isActive: boolean }) =>
        `flex gap-1 items-center text-xl ${isActive ? "text-[#FF653F] font-bold" : "text-[#9A8678] hover:text-yellow-600"}`;

    return (
        <header>
            <nav className="max-w-11/12 flex justify-end mt-10">
                <ul className="flex gap-5 mr-10">
                    <NavLink to="/auth/login" className={ulLiClass}>
                        <LucideUser size={16} />
                        Inicio Sesión
                    </NavLink>
                    <NavLink to="/" className={ulLiClass}>
                        <LucideHouse size={16} />
                        Inicio
                    </NavLink>
                    <NavLink to="/inventory" className={ulLiClass}>
                        <PackageOpen size={16} />
                        Inventario
                    </NavLink>
                </ul>
            </nav>
        </header>
    );
}
export default Header;
