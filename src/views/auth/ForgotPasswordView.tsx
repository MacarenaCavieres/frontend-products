import ErrorsMessage from "@/components/ErrorsMessage";
import Spinner from "@/components/Spinner";
import { forgotPassword } from "@/services/authService";
import type { ForgotPasswordRequest } from "@/types/authType";
import { useMutation } from "@tanstack/react-query";
import { LucideRotateCcw } from "lucide-react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

function ForgotPasswordView() {
    const initialValues: ForgotPasswordRequest = {
        email: "",
    };

    const {
        register,
        reset,
        handleSubmit,
        formState: { errors },
    } = useForm<ForgotPasswordRequest>({ defaultValues: initialValues });

    const { mutate, isPending } = useMutation({
        mutationFn: forgotPassword,
        onError: (response) => {
            toast.error(`Hubo un error; ${response.message}`);
        },
        onSuccess: () => {
            toast.success(`Email enviado`);
            reset();
        },
    });

    const handleForgotPassword = (formData: ForgotPasswordRequest) => {
        mutate(formData);
    };

    return (
        <>
            <div className="mb-10">
                <div className="flex gap-2 justify-center items-center mb-2">
                    <LucideRotateCcw size={48} />
                    <h3 className="text-4xl font-semibold">Recupere su contraseña</h3>
                </div>
                <div>
                    <h6>Se le enviara un código al email para reestablecer la contraseña</h6>
                </div>
            </div>
            <form
                className="flex flex-col space-y-4 border rounded-xl p-4 bg-[#E6E6E6] text-[#202940]"
                onSubmit={handleSubmit(handleForgotPassword)}
                noValidate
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
                            required: "El Email de registro es obligatorio",
                            pattern: {
                                value: /\S+@\S+\.\S+/,
                                message: "E-mail no válido",
                            },
                        })}
                    />
                    {errors.email && <ErrorsMessage>{errors.email.message}</ErrorsMessage>}
                </div>

                <button
                    className="p-3 rounded-xl bg-[#202940] text-[#E6E6E6] uppercase text-xl cursor-pointer mt-2 disabled:cursor-not-allowed"
                    disabled={isPending}
                >
                    {isPending ? <Spinner /> : "Enviar código"}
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
                        ¿Necesitas registrarte? Ve a{" "}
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
export default ForgotPasswordView;
