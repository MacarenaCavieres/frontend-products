import { useForm } from "react-hook-form";
import { LucideCreditCard, LucideLock, LucideCalendar, LucideUser, LucideCheckCircle2 } from "lucide-react";
import Spinner from "@/components/Spinner";
import ErrorsMessage from "@/components/ErrorsMessage";
import { useMutation } from "@tanstack/react-query";
import { createPayment } from "@/services/paymentService";
import type { PaymentForm, PaymentRequestAPI, ProductRequestSummary } from "@/types/paymentType";
import { useCart } from "@/hooks/useCart";

function PaymentView() {
    const { state, total } = useCart();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<PaymentForm>({
        defaultValues: {
            cardNumber: "",
            cardName: "",
            expiryDate: "",
            cvv: "",
        },
    });

    const { mutate, isPending } = useMutation({
        mutationFn: createPayment,
    });

    const handlePayment = () => {
        const cart: ProductRequestSummary[] = state.cart.map((item) => {
            return {
                productId: item.id,
                quantity: item.quantity,
                priceAtPurchase: item.price,
            };
        });

        const data: PaymentRequestAPI = {
            amount: parseInt(total.toString()),
            address: state.deliveryAddress?.address || "Retiro en sucursal",
            items: cart,
        };
        console.log(data);

        mutate(data);
    };

    // // Pantalla de éxito tras el pago simulado
    // if (isSuccess) {
    //     return (
    //         <div className="flex flex-col items-center justify-center p-10 text-center bg-emerald-50 border border-emerald-200 rounded-2xl max-w-md mx-auto my-10">
    //             <LucideCheckCircle2 size={64} className="text-emerald-600 animate-bounce" />
    //             <h3 className="text-2xl font-bold text-emerald-900 mt-4">¡Pago Exitoso!</h3>
    //             <p className="text-emerald-700 mt-2">
    //                 Tu simulación de compra se ha procesado correctamente. Gracias por completar el flujo.
    //             </p>
    //         </div>
    //     );
    // }

    return (
        <div className="max-w-md mx-auto my-10 p-6 border rounded-2xl bg-[#D3D4C0] text-[#202940] shadow-sm mt-26">
            <div className="flex gap-2 justify-center items-center mb-6">
                <LucideCreditCard size={32} />
                <h3 className="text-2xl font-semibold">Simular Pago con Tarjeta</h3>
            </div>

            <form className="flex flex-col space-y-4" onSubmit={handleSubmit(handlePayment)}>
                <div className="flex flex-col gap-1">
                    <label htmlFor="cardName" className="font-semibold text-sm flex items-center gap-1">
                        <LucideUser size={16} /> Nombre en la tarjeta
                    </label>
                    <input
                        type="text"
                        placeholder="Juan Pérez"
                        id="cardName"
                        className="border rounded-lg p-2 bg-white placeholder-[#607B8F]"
                        {...register("cardName", { required: "El nombre es obligatorio" })}
                    />
                    {errors.cardName && <ErrorsMessage>{errors.cardName.message}</ErrorsMessage>}
                </div>

                <div className="flex flex-col gap-1">
                    <label htmlFor="cardNumber" className="font-semibold text-sm flex items-center gap-1">
                        <LucideCreditCard size={16} /> Número de tarjeta
                    </label>
                    <input
                        type="text"
                        placeholder="4557 0000 0000 0000"
                        id="cardNumber"
                        maxLength={19}
                        className="border rounded-lg p-2 bg-white placeholder-[#607B8F]"
                        {...register("cardNumber", {
                            required: "El número de tarjeta es obligatorio",
                            pattern: {
                                value: /^[0-9\s]{16,19}$/,
                                message: "Formato de tarjeta no válido",
                            },
                        })}
                    />
                    {errors.cardNumber && <ErrorsMessage>{errors.cardNumber.message}</ErrorsMessage>}
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1">
                        <label htmlFor="expiryDate" className="font-semibold text-sm flex items-center gap-1">
                            <LucideCalendar size={16} /> Vencimiento
                        </label>
                        <input
                            type="text"
                            placeholder="MM/AA"
                            id="expiryDate"
                            maxLength={5}
                            className="border rounded-lg p-2 bg-white placeholder-[#607B8F]"
                            {...register("expiryDate", {
                                required: "Obligatorio",
                                pattern: {
                                    value: /^(0[1-9]|1[0-2])\/?([0-9]{2})$/,
                                    message: "Formato MM/AA",
                                },
                            })}
                        />
                        {errors.expiryDate && <ErrorsMessage>{errors.expiryDate.message}</ErrorsMessage>}
                    </div>

                    <div className="flex flex-col gap-1">
                        <label htmlFor="cvv" className="font-semibold text-sm flex items-center gap-1">
                            <LucideLock size={16} /> CVV
                        </label>
                        <input
                            type="password"
                            placeholder="123"
                            id="cvv"
                            maxLength={4}
                            className="border rounded-lg p-2 bg-white placeholder-[#607B8F]"
                            {...register("cvv", {
                                required: "Obligatorio",
                                pattern: {
                                    value: /^[0-9]{3,4}$/,
                                    message: "3 o 4 dígitos",
                                },
                            })}
                        />
                        {errors.cvv && <ErrorsMessage>{errors.cvv.message}</ErrorsMessage>}
                    </div>
                </div>

                <button
                    type="submit"
                    className="p-3 rounded-xl bg-[#202940] text-[#E6E6E6] uppercase text-lg font-medium cursor-pointer mt-4 flex justify-center items-center gap-2 hover:bg-[#2d3a5a] transition-colors"
                    disabled={isPending}
                >
                    {isPending ? (
                        <>
                            <Spinner /> Procesando Pago...
                        </>
                    ) : (
                        "Pagar Ahora"
                    )}
                </button>

                <div className="flex items-center justify-center gap-1 text-xs text-gray-500 mt-2">
                    <LucideLock size={12} />
                    <span>Conexión cifrada de simulación SSL de 256 bits</span>
                </div>
            </form>
        </div>
    );
}

export default PaymentView;
