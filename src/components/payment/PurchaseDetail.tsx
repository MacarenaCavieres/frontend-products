import { getPaymentDetail } from "@/services/paymentService";
import { formatDateTime } from "@/utils/formatDate";
import { formatPrice } from "@/utils/formatPrice";
import { useQuery } from "@tanstack/react-query";
import { LucideCalendar, LucideDollarSign, LucideHash, LucideMapPin, LucideX } from "lucide-react";
import { useSearchParams } from "react-router-dom";

function PurchaseDetail() {
    const [searchParams, setSearchParams] = useSearchParams();
    const paymentId = searchParams.get("paymentId");

    const { data, isLoading, isError } = useQuery({
        queryKey: ["paymentDetail"],
        queryFn: () => getPaymentDetail(paymentId!),
        enabled: !!paymentId,
    });

    const handleClose = () => {
        searchParams.delete("paymentId");
        setSearchParams(searchParams);
    };

    if (!paymentId) return null;

    if (isLoading) return "Cargando...";
    if (isError) return "Hubo un error...";

    if (data)
        return (
            <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-fade-in">
                <div className="bg-[#E6E6E6] rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[85vh]">
                    <div className="bg-[#202940] text-white p-5 flex items-center justify-between">
                        <div>
                            <h5 className="text-xl font-bold text-[#F3E4C9]">Detalle de la Compra</h5>
                            <p className="text-xs text-gray-400 mt-0.5">Comprobante digital de transacción</p>
                        </div>
                        <button
                            onClick={handleClose}
                            className="text-gray-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
                        >
                            <LucideX size={22} />
                        </button>
                    </div>

                    <div className="p-6 overflow-y-auto space-y-6">
                        {isLoading && (
                            <div className="flex justify-center items-center py-12">
                                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#202940]"></div>
                            </div>
                        )}

                        {isError && (
                            <div className="p-4 bg-red-100 text-red-700 rounded-xl text-center text-sm font-medium">
                                No se pudo recuperar la información de este pedido.
                            </div>
                        )}

                        {data && (
                            <>
                                <div className="bg-[#D3D4C0] rounded-xl p-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-[#202940]">
                                    <div className="flex gap-2.5 items-start">
                                        <LucideHash size={16} className="text-[#4a5568] mt-1 shrink-0" />
                                        <div>
                                            <p className="text-[11px] uppercase tracking-wider text-[#5f6854] font-bold">
                                                ID Pedido
                                            </p>
                                            <p className="text-sm font-bold break-all">{data.id}</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-2.5 items-start">
                                        <LucideCalendar size={16} className="text-[#4a5568] mt-1 shrink-0" />
                                        <div>
                                            <p className="text-[11px] uppercase tracking-wider text-[#5f6854] font-bold">
                                                Fecha
                                            </p>
                                            <p className="text-sm font-bold">{formatDateTime(data.createdAt)}</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-2.5 items-start sm:col-span-2">
                                        <LucideMapPin size={16} className="text-[#4a5568] mt-1 shrink-0" />
                                        <div>
                                            <p className="text-[11px] uppercase tracking-wider text-[#5f6854] font-bold">
                                                Destino de Entrega
                                            </p>
                                            <p className="text-sm font-medium">{data.address}</p>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <h6 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-3">
                                        Productos
                                    </h6>
                                    <div className="bg-white border border-gray-200 rounded-xl divide-y divide-gray-100 overflow-hidden">
                                        {data.items.map((item) => (
                                            <div key={item.id} className="p-4 flex items-center justify-between gap-4">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-14 h-14 bg-gray-50 border rounded-lg overflow-hidden shrink-0 flex items-center justify-center">
                                                        <img
                                                            src={item.product.urlImage}
                                                            alt={item.product.name}
                                                            className="w-full h-full object-cover"
                                                        />
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-bold text-[#202940]">
                                                            {item.product.name}
                                                        </p>
                                                        <p className="text-xs text-gray-400 font-medium">
                                                            {item.product.brand} · {item.product.model}
                                                        </p>
                                                        <p className="text-xs text-gray-500 mt-0.5">
                                                            Cantidad: {item.quantity}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="text-right shrink-0">
                                                    <p className="text-sm font-bold text-[#202940]">
                                                        {formatPrice(item.priceAtPurchase * item.quantity)}
                                                    </p>
                                                    {item.quantity > 1 && (
                                                        <p className="text-[10px] text-gray-400">
                                                            {formatPrice(item.priceAtPurchase)} c/u
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="border-t border-gray-200 pt-4 flex justify-between items-center">
                                    <div className="flex items-center gap-2 text-gray-500 font-medium text-sm">
                                        <LucideDollarSign size={16} />
                                        <span>Total de la transacción</span>
                                    </div>
                                    <p className="text-xl font-black text-[#202940]">{formatPrice(data.amount)}</p>
                                </div>
                            </>
                        )}
                    </div>

                    <div className="bg-gray-50 p-4 border-t border-gray-200 flex justify-end">
                        <button
                            onClick={handleClose}
                            className="bg-[#202940] text-[#E6E6E6] hover:bg-[#2d3a5a] font-bold text-xs py-2.5 px-5 rounded-xl transition-colors cursor-pointer"
                        >
                            Cerrar Registro
                        </button>
                    </div>
                </div>
            </div>
        );
}
export default PurchaseDetail;
