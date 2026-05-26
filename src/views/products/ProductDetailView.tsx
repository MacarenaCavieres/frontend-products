import { getProduct } from "@/services/productService";
import { formatPrice } from "@/utils/formatPrice";
import { useQuery } from "@tanstack/react-query";
import { LucideStore, LucideTruck } from "lucide-react";
import { Navigate, useParams } from "react-router-dom";

function ProductDetailView() {
    const { productId } = useParams();
    const { data, isError, isLoading } = useQuery({
        queryKey: ["productDetail", productId],
        queryFn: () => getProduct(+productId!),
    });

    if (isLoading) return "Cargando...";
    if (isError) return <Navigate to="/404" />;
    if (data)
        return (
            <div className="grid grid-cols-2 gap-10 mt-20 mx-auto max-w-6xl">
                <section className="flex flex-col gap-5">
                    <img src={data.urlImage} alt={data.name} />
                    <p className="font-bold text-xl">{data.description}</p>
                </section>
                <section className="border-2 border-slate-500 rounded-xl p-4">
                    <article className="flex flex-col h-full min-h-100">
                        <div className="flex flex-col gap-4 mt-10">
                            <p className="font-2xl font-bold text-3xl">{data.name}</p>
                            <p className="font-2xl font-bold text-5xl">{formatPrice(data.price)}</p>
                            <div className="flex justify-between ">
                                <p>Transferencia / Débito</p>
                                <button className="bg-amber-400 text-amber-950 rounded-xl font-bold cursor-pointer p-3">
                                    Agregar al carrito
                                </button>
                            </div>
                        </div>
                        <div className="mt-auto mb-10 flex flex-col gap-4">
                            <p className="text-xl text-slate-500 font-bold">Métodos de entrega</p>
                            <div className="flex gap-4 items-center">
                                <LucideTruck size={40} />
                                <p className="text-2xl text-slate-500 font-bold">Despacho a domicilio</p>
                                <p className="bg-green-400 text-slate-800 rounded-xl p-1">Disponible</p>
                            </div>
                            <div className="flex gap-4 items-center">
                                <LucideStore size={40} />
                                <p className="text-2xl text-slate-500 font-bold">Retiro en tienda</p>
                                <p className="bg-green-400 text-slate-800 rounded-xl p-1">Disponible</p>
                            </div>
                        </div>
                    </article>
                </section>
            </div>
        );
}
export default ProductDetailView;
