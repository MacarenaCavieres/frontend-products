import { Link, useNavigate } from "react-router-dom";
import type { DraftUser } from "@/types/authType";
import { LucideUserRoundPlus } from "lucide-react";
import { useForm } from "react-hook-form";
import ErrorsMessage from "@/components/ErrorsMessage";
import { useMutation } from "@tanstack/react-query";
import { registerUser } from "@/services/authService";
import { toast } from "react-toastify";
import Spinner from "@/components/Spinner";

function RegisterView() {
    const navigate = useNavigate();

    const initialValues: DraftUser = {
        name: "",
        lastname: "",
        email: "",
        password: "",
        confirm_password: "",
    };

    const {
        register,
        handleSubmit,
        reset,
        getValues,
        formState: { errors },
    } = useForm<DraftUser>({ defaultValues: initialValues });

    const { mutate, isPending } = useMutation({
        mutationFn: registerUser,
        onError: (response) => {
            toast.error(`Usuario no puede crearse; ${response.message}`);
        },
        onSuccess: (response) => {
            toast.success(`Usuario ${response?.name} creado con éxito`);
            reset();
            navigate("/auth/login");
        },
    });

    const handleRegister = (formData: DraftUser) => {
        mutate(formData);
    };

    return (
        <>
            <div className="flex gap-2 justify-center mb-10 items-center">
                <LucideUserRoundPlus size={48} />
                <h3 className="text-4xl font-semibold">Regístrate</h3>
            </div>
            <form
                className="flex flex-col space-y-4 border rounded-xl p-4 bg-[#E6E6E6] text-[#202940]"
                onSubmit={handleSubmit(handleRegister)}
                noValidate
            >
                <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="font-semibold">
                        Nombre
                    </label>
                    <input
                        type="name"
                        placeholder="Ingrese su nombre"
                        id="name"
                        className="border rounded p-2 placeholder-[#607B8F]"
                        {...register("name", {
                            required: "El nombre es obligatorio",
                            pattern: {
                                value: /^[a-zA-ZáéíóúüñÁÉÍÓÚÜÑ]+(?: [a-zA-ZáéíóúüñÁÉÍÓÚÜÑ]+)*$/,
                                message: "El nombre no puede tener carácteres especiales",
                            },
                        })}
                    />
                    {errors.name && <ErrorsMessage>{errors.name.message}</ErrorsMessage>}
                </div>
                <div className="flex flex-col gap-2">
                    <label htmlFor="lastname" className="font-semibold">
                        Apellido
                    </label>
                    <input
                        type="text"
                        placeholder="Ingrese su apellido"
                        id="lastname"
                        className="border rounded p-2 placeholder-[#607B8F]"
                        {...register("lastname", {
                            required: "El apellido es obligatorio",
                            pattern: {
                                value: /^[a-zA-ZáéíóúüñÁÉÍÓÚÜÑ]+(?: [a-zA-ZáéíóúüñÁÉÍÓÚÜÑ]+)*$/,
                                message: "El apellido no puede tener carácteres especiales",
                            },
                        })}
                    />
                    {errors.lastname && <ErrorsMessage>{errors.lastname.message}</ErrorsMessage>}
                </div>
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
                    {isPending ? <Spinner /> : "Registrarse"}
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
                        ¿Se te olvido la contraseña? Ve a{" "}
                        <span>
                            <Link to="/auth/forgot-password" className="text-amber-900 font-bold">
                                Recuperar contraseña
                            </Link>
                        </span>
                    </p>
                </div>
            </form>
        </>
    );
}
export default RegisterView;
