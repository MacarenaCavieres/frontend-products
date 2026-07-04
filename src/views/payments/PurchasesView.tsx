import PurchaseDetail from "@/components/payment/PurchaseDetail";
import { getAllPayments } from "@/services/paymentService";
import { formatDateTime } from "@/utils/formatDate";
import { formatPrice } from "@/utils/formatPrice";
import { useQuery } from "@tanstack/react-query";
import {
    LucideArrowRight,
    LucideCalendar,
    LucideDollarSign,
    LucideHash,
    LucideMapPin,
    LucideShoppingBag,
} from "lucide-react";
import { useSearchParams } from "react-router-dom";

function PurchasesView() {
    const [searchParams, setSearchParams] = useSearchParams();

    const { data, isLoading, isError } = useQuery({
        queryKey: ["purchases"],
        queryFn: getAllPayments,
    });

    const handleOpenModal = (id: number | string) => {
        searchParams.set("paymentId", id.toString());
        setSearchParams(searchParams);
    };

    if (isLoading) return "Cargando...";
    if (isError) return "Hubo un error...";
    if (data)
        return (
            <div className="max-w-5xl mx-auto my-12 px-4 mt-26">
                <div className="flex flex-col items-center justify-center gap-2 mb-10">
                    <div className="bg-[#F3E4C9] text-[#202940] p-3 rounded-full">
                        <LucideShoppingBag size={32} />
                    </div>
                    <h3 className="text-3xl font-bold text-[#E6E6E6]">Historial de Compras</h3>
                    <p className="text-gray-400 text-sm">Revisa el estado y detalle de todas tus transacciones.</p>
                </div>

                <div className="flex flex-col gap-4">
                    {data.map((item) => (
                        <div
                            className="bg-[#D3D4C0] border border-[#b8b9a4] rounded-xl shadow-md p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:shadow-lg transition-all"
                            key={item.id}
                        >
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 flex-1">
                                <div className="flex items-start gap-3">
                                    <LucideHash className="text-[#4a5568] mt-0.5 shrink-0" size={18} />
                                    <div>
                                        <p className="text-xs font-semibold uppercase tracking-wider text-[#5f6854]">
                                            ID Transacción
                                        </p>
                                        <p className="text-sm font-bold text-[#202940] break-all">{item.id}</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <LucideDollarSign className="text-[#4a5568] mt-0.5 shrink-0" size={18} />
                                    <div>
                                        <p className="text-xs font-semibold uppercase tracking-wider text-[#5f6854]">
                                            Total Pagado
                                        </p>
                                        <p className="text-sm font-black text-[#202940]">{formatPrice(item.amount)}</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3 sm:col-span-2 md:col-span-1">
                                    <LucideMapPin className="text-[#4a5568] mt-0.5 shrink-0" size={18} />
                                    <div>
                                        <p className="text-xs font-semibold uppercase tracking-wider text-[#5f6854]">
                                            Entrega
                                        </p>
                                        <p className="text-sm font-medium text-[#2d3748] line-clamp-1">
                                            {item.address}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center gap-4 pt-4 md:pt-0 border-t md:border-t-0 border-[#b8b9a4]">
                                <div className="flex items-center gap-2 md:text-right">
                                    <LucideCalendar className="text-[#4a5568] shrink-0" size={14} />
                                    <span className="text-xs text-[#2d3748] font-bold">
                                        {formatDateTime(item.createdAt)}
                                    </span>
                                </div>
                                <button
                                    className="w-full sm:w-auto bg-[#202940] hover:bg-[#2d3a5a] text-[#E6E6E6] text-xs font-bold py-2.5 px-5 rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer group whitespace-nowrap shadow-sm"
                                    onClick={() => handleOpenModal(item.id)}
                                >
                                    Ver Detalle
                                    <LucideArrowRight
                                        className="group-hover:translate-x-0.5 transition-transform"
                                        size={14}
                                    />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
                <PurchaseDetail />
            </div>
        );
}
export default PurchasesView;
