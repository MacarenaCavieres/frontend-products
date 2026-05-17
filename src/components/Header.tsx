import { NavLink } from "react-router-dom";

function Header() {
    const ulLiClass = ({ isActive }: { isActive: boolean }) =>
        `text-sm font-semibold transition-all duration-200 flex items-center gap-1 px-3 py-2 rounded-lg ${
            isActive
                ? "text-yellow-500 bg-yellow-50"
                : "text-slate-600 hover:text-yellow-600 hover:bg-slate-50"
        }`;

    return (
        <header>
            <nav className="max-w-7xl flex justify-end mt-10">
                <ul className="flex gap-5 mr-10">
                    <NavLink to="/" className={ulLiClass}>
                        Inicio
                    </NavLink>
                    <NavLink to="/inventory" className={ulLiClass}>
                        Inventario
                    </NavLink>
                </ul>
            </nav>
        </header>
    );
}
export default Header;
