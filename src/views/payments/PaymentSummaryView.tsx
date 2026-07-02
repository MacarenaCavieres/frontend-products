import { useCart } from "@/hooks/useCart";
import { formatDateTime } from "@/utils/formatDate";
import { formatPrice } from "@/utils/formatPrice";
import {
    LucideArrowRight,
    LucideCalendar,
    LucideCircleCheckBig,
    LucideHash,
    LucideMapPin,
    LucideShoppingBag,
} from "lucide-react";
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function PaymentSummaryView() {
    const location = useLocation();
    const navigate = useNavigate();
    const { state, dispatch } = useCart();

    const fromPayment = location.state?.fromPayment;

    useEffect(() => {
        if (!fromPayment) {
            navigate("/", { replace: true });
            return;
        }
    }, [fromPayment, navigate, dispatch]);

    if (!fromPayment) return null;
    const orderTotal = state.paymentSummary?.items.reduce((acc, item) => acc + item.priceAtPurchase * item.quantity, 0);

    if (state.paymentSummary) {
        return (
            <div className="max-w-3xl mx-auto my-12 px-4">
                <div className="flex flex-col items-center justify-center text-center mb-10 mt-10">
                    <div className="bg-green-100 p-4 rounded-full text-green-600 mb-4">
                        <LucideCircleCheckBig size={48} />
                    </div>
                    <h5 className="text-3xl font-bold text-green-700">¡Pago Procesado con Éxito!</h5>
                    <p className="text-gray-500 mt-1">Tu orden ha sido registrada en nuestro sistema.</p>
                </div>

                <div className="bg-[#F3E4C9] border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
                    <div className="bg-[#202940] text-white p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="flex items-start gap-3">
                            <LucideHash className="mt-1 text-[#D3D4C0]" size={20} />
                            <div>
                                <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">
                                    ID del pedido
                                </p>
                                <p className="text-sm font-medium break-all">{state.paymentSummary?.id}</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <LucideCalendar className="mt-1 text-[#D3D4C0]" size={20} />
                            <div>
                                <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">
                                    Fecha de compra
                                </p>
                                <p className="text-sm font-medium">
                                    {state.paymentSummary?.createdAt
                                        ? formatDateTime(state.paymentSummary?.createdAt)
                                        : "N/A"}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <LucideMapPin className="mt-1 text-[#D3D4C0]" size={20} />
                            <div>
                                <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">
                                    Dirección de entrega
                                </p>
                                <p className="text-sm font-medium">{state.paymentSummary?.address}</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-6">
                        <h4 className="text-lg font-bold text-[#202940] mb-4 border-b pb-2">Artículos adquiridos</h4>

                        <div className="divide-y divide-gray-300">
                            {state.paymentSummary?.items.map((item) => (
                                <div
                                    key={item.id}
                                    className="py-4 flex items-center justify-between gap-4 first:pt-0 last:pb-0"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-20 h-20 bg-gray-50 border rounded-xl overflow-hidden shrink-0 flex items-center justify-center">
                                            <img
                                                src={item.product.urlImage}
                                                alt={`Imagen de ${item.product.name}`}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <div>
                                            <h6 className="font-semibold text-[#202940] text-base">
                                                {item.product.name}
                                            </h6>
                                            <p className="text-sm text-gray-500">Cantidad: {item.quantity}</p>
                                        </div>
                                    </div>

                                    <div className="text-right">
                                        <p className="font-bold text-[#202940]">
                                            {formatPrice(item.priceAtPurchase * item.quantity)}
                                        </p>
                                        {item.quantity > 1 && (
                                            <p className="text-xs text-gray-400">
                                                {formatPrice(item.priceAtPurchase)} c/u
                                            </p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-6 pt-4 border-t border-gray-300 flex justify-between items-center">
                            <p className="text-base font-medium text-gray-600">Total pagado</p>
                            <p className="text-2xl font-black text-[#202940]">
                                {orderTotal ? formatPrice(orderTotal) : 0}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        );
    } else {
        return (
            <div className="max-w-md mx-auto my-24 px-4">
                <div className="bg-[#B0BA99] border border-gray-100 rounded-2xl shadow-md p-8 text-center flex flex-col items-center">
                    <div className="bg-[#F3E4C9] text-[#202940] p-4 rounded-full mb-6">
                        <LucideShoppingBag size={40} />
                    </div>

                    <h4 className="text-2xl font-bold text-[#202940] mb-3">La página ha expirado</h4>

                    <p className="text-gray-700 text-sm leading-relaxed mb-8">
                        Por motivos de seguridad, el resumen temporal de la transacción ya no está disponible en esta
                        pantalla. Para ver el detalle de su compra vaya a la sección "Mis compras".
                    </p>

                    <button
                        onClick={() => navigate("/users/purchases")}
                        className="w-full bg-[#202940] text-white py-3.5 px-6 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-[#2d3a5a] transition-all transform hover:scale-[1.01] shadow-sm cursor-pointer"
                    >
                        Ir a la sección "Mis Compras"
                        <LucideArrowRight size={18} />
                    </button>
                </div>
            </div>
        );
    }
}
export default PaymentSummaryView;
