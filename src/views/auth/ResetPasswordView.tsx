import ErrorsMessage from "@/components/ErrorsMessage";
import Spinner from "@/components/Spinner";
import { resetPassword } from "@/services/authService";
import type { ResetPasswordBody, ResetPasswordRequest } from "@/types/authType";
import { useMutation } from "@tanstack/react-query";
import { LucideKeyRound } from "lucide-react";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function ResetPasswordView() {
    const navigate = useNavigate();
    const { search } = useLocation();
    const tokenArray = search.split("=");

    const initialValues: ResetPasswordRequest = {
        password: "",
        confirm_password: "",
    };

    const {
        register,
        reset,
        getValues,
        handleSubmit,
        formState: { errors },
    } = useForm<ResetPasswordRequest>({ defaultValues: initialValues });

    const { mutate, isPending } = useMutation({
        mutationFn: resetPassword,
        onError: (response) => {
            toast.error(`Hubo un error; ${response.message}`);
        },
        onSuccess: (response) => {
            toast.success(`${response}; Inicie sesión`);
            reset();
            navigate("/auth/login");
        },
    });

    const handleResetPassword = (formData: ResetPasswordRequest) => {
        const token = tokenArray[tokenArray.length - 1];
        const data: ResetPasswordBody = {
            password: formData.password,
            token,
        };
        if (token) {
            mutate(data);
        }
    };

    return (
        <>
            <div className="flex gap-2 justify-center mb-10 items-center">
                <LucideKeyRound size={48} />
                <h3 className="text-4xl font-semibold">Restablecer Contraseña</h3>
            </div>
            <form
                className="flex flex-col space-y-4 border rounded-xl p-4 bg-[#E6E6E6] text-[#202940]"
                onSubmit={handleSubmit(handleResetPassword)}
                noValidate
            >
                <div className="flex flex-col gap-2">
                    <label htmlFor="password" className="font-semibold">
                        Ingrese su nueva contraseña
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
                <div className="flex flex-col gap-2">
                    <label htmlFor="confirm_password" className="font-semibold">
                        Repita contraseña
                    </label>
                    <input
                        type="password"
                        placeholder="Ingrese su contraseña"
                        id="confirm_password"
                        className="border rounded p-2 placeholder-[#607B8F]"
                        {...register("confirm_password", {
                            required: "Repetir Password es obligatorio",
                            validate: (value) => value === getValues("password") || "Las contraseñas no son iguales",
                        })}
                    />
                    {errors.confirm_password && <ErrorsMessage>{errors.confirm_password.message}</ErrorsMessage>}
                </div>
                <button
                    className="p-3 rounded-xl bg-[#202940] text-[#E6E6E6] uppercase text-xl cursor-pointer mt-2"
                    disabled={isPending}
                >
                    {isPending ? <Spinner /> : "Restablecer"}
                </button>
                <div>
                    <p className="mb-2">
                        ¿Ya tienes cuenta? Ve al{" "}
                        <span>
                            <Link to="/auth/login" className="text-amber-900 font-bold">
                                Login
                            </Link>
                        </span>
                    </p>
                    <p>
                        ¿Quieres registrarte? Ve a{" "}
                        <span>
                            <Link to="/auth/register" className="text-amber-900 font-bold">
                                Registrarse
                            </Link>
                        </span>
                    </p>
                </div>
            </form>
        </>
    );
}
export default ResetPasswordView;
