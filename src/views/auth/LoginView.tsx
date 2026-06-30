import ErrorsMessage from "@/components/ErrorsMessage";
import Spinner from "@/components/Spinner";
import { useAuth } from "@/hooks/useAuth";
import { loginUser } from "@/services/authService";
import type { LoginRequest } from "@/types/authType";
import { useMutation } from "@tanstack/react-query";
import { LucideKeyRound } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function LoginView() {
    const [bgClass, setBgClass] = useState("text-[#F3E4C9]");
    const navigate = useNavigate();
    const { login } = useAuth();
    const location = useLocation();

    const isCommingFromCart = location.state?.from === "/products/cart";

    const initialValues: LoginRequest = {
        email: "",
        password: "",
    };

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<LoginRequest>({ defaultValues: initialValues });

    const { mutate, isPending } = useMutation({
        mutationFn: loginUser,
        onError: (response) => {
            toast.error(`Hubo un error, intentelo mas tarde; ${response.message}`);
        },
        onSuccess: async (data) => {
            if (data) {
                await login(data.token, data.roles);
                toast.success("Inicio de sesión exitoso");
                reset();
                if (isCommingFromCart) {
                    navigate("/products/delivery");
                } else {
                    navigate("/");
                }
            }
        },
    });

    const handleLogin = (formData: LoginRequest) => {
        mutate(formData);
    };

    useEffect(() => {
        if (isCommingFromCart) {
            const timer = setTimeout(() => {
                setBgClass("underline text-amber-300 rounded-md scale-105 transition-all duration-500");
            }, 500);

            return () => clearTimeout(timer);
        }
    }, [isCommingFromCart]);

    return (
        <>
            <div className="mb-10">
                <div className="flex gap-2 justify-center items-center">
                    <LucideKeyRound size={48} />
                    <h3 className="text-4xl font-semibold">Inicia Sesión</h3>
                </div>
                {isCommingFromCart && (
                    <div className="flex justify-center">
                        <h4 className={`font-bold text-xl mt-5 text-center inline-block ${bgClass}`}>
                            Inicie sesión para continuar con la compra
                        </h4>
                    </div>
                )}
            </div>
            <form
                className="flex flex-col space-y-6 border rounded-xl p-4 bg-[#E6E6E6] text-[#202940]"
                onSubmit={handleSubmit(handleLogin)}
            >
                <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="font-semibold">
                        Email
                    </label>
                    <input
                        type="email"
                        placeholder="Ingrese su email"
                        id="email"
                        className="border rounded p-2 placeholder-[#607B8F]"
                        {...register("email", {
                            pattern: {
                                value: /\S+@\S+\.\S+/,
                                message: "E-mail no válido",
                            },
                        })}
                    />
                    {errors.email && <ErrorsMessage>{errors.email.message}</ErrorsMessage>}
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
                        {...register("password", {
                            required: "La contraseña es obligatoria",
                            minLength: {
                                value: 8,
                                message: "La contraseña no puede tener menos de 8 caracteres",
                            },
                        })}
                    />
                    {errors.password && <ErrorsMessage>{errors.password.message}</ErrorsMessage>}
                </div>
                <button
                    className="p-3 rounded-xl bg-[#202940] text-[#E6E6E6] uppercase text-xl cursor-pointer mt-2"
                    disabled={isPending}
                >
                    {isPending ? <Spinner /> : "Ingresar"}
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
