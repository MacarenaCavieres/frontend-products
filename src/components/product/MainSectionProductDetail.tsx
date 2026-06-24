import { useCart } from "@/hooks/useCart";
import type { ProductDetail } from "@/types/productType";
import { formatPrice } from "@/utils/formatPrice";
import { LucideStore, LucideTruck } from "lucide-react";

type Props = {
    data: ProductDetail;
};

function MainSectionProductDetail({ data }: Props) {
    const { dispatch } = useCart();
    const handleAddToCart = (data: ProductDetail) => {
        dispatch({ type: "add-to-cart", payload: { newItem: data } });
    };

    return (
        <div className="grid grid-cols-2 gap-14 mt-20 mx-auto items-start mb-20">
            <section className="flex flex-col gap-5">
                <img src={data.urlImage} alt={data.name} />
            </section>
            <section className="border-2 border-slate-500 rounded-xl p-4">
                <article className="flex flex-col h-full min-h-100">
                    <div className="flex flex-col gap-4 mt-10">
                        <p className="font-2xl font-bold text-3xl">{data.name}</p>
                        <p className="font-2xl font-bold text-5xl">{formatPrice(data.price)}</p>
                        <div className="flex gap-6">
                            <p className="text-slate-400 font-semibold">ID: {data.id}</p>
                            <p className="text-slate-400 font-semibold">Cantidad disponible: {data.quantity}</p>
                        </div>
                        <div className="flex justify-between">
                            <p>Transferencia / Débito</p>
                            <div>
                                <button
                                    className="bg-amber-400 text-amber-950 rounded-xl font-bold cursor-pointer p-3"
                                    onClick={() => handleAddToCart(data)}
                                >
                                    Agregar al carrito
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className="mt-10 flex flex-col gap-4">
                        <p className="text-xl text-slate-500 font-bold">Métodos de entrega</p>
                        <div className="flex gap-4 items-center">
                            <LucideTruck size={32} />
                            <p className="text-xl text-slate-500 font-bold">Despacho a domicilio</p>
                            <p className="bg-green-400 text-slate-800 rounded-xl p-1">Disponible</p>
                        </div>
                        <div className="flex gap-4 items-center">
                            <LucideStore size={32} />
                            <p className="text-xl text-slate-500 font-bold">Retiro en tienda</p>
                            <p className="bg-green-400 text-slate-800 rounded-xl p-1">Disponible</p>
                        </div>
                    </div>
                </article>
            </section>
        </div>
    );
}
export default MainSectionProductDetail;
