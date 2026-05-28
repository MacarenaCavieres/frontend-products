import { LucideKeyRound } from "lucide-react";
import { Link } from "react-router-dom";

function LoginView() {
    return (
        <>
            <div className="flex gap-2 justify-center mb-10 items-center">
                <LucideKeyRound size={48} />
                <h3 className="text-4xl font-semibold">Inicia Sesión</h3>
            </div>
            <form className="flex flex-col space-y-6 border rounded-xl p-4 bg-[#E6E6E6] text-[#202940]">
                <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="font-semibold">
                        Email
                    </label>
                    <input
                        type="email"
                        placeholder="Ingrese su email"
                        id="email"
                        className="border rounded p-2 placeholder-[#607B8F]"
                    />
                </div>
                <div className="flex flex-col gap-2">
                    <label htmlFor="password" className="font-semibold">
                        Contraseña
                    </label>
                    <input
                        type="password"
                        placeholder="Ingrese su contraseña"
                        id="password"
                        className="border rounded p-2 placeholder-[#607B8F]"
                    />
                </div>
                <button className="p-3 rounded-xl bg-[#202940] text-[#E6E6E6] uppercase text-xl cursor-pointer mt-2">
                    Ingresar
                </button>
                <div>
                    <p>
                        ¿No tienes cuenta?{" "}
                        <span>
                            <Link to="/auth/register" className="text-amber-900 font-bold">
                                Regístrate
                            </Link>
                        </span>{" "}
                        con nosotros
                    </p>
                </div>
            </form>
        </>
    );
}
export default LoginView;
