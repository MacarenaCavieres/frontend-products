import { useCart } from "@/hooks/useCart";
import { formatPrice } from "@/utils/formatPrice";

function CartView() {
    const { state } = useCart();

    return (
        <div>
            <h3 className="text-3xl font-bold my-14">Carrito</h3>
            <ul>
                {state.cart.length > 0 &&
                    state.cart.map((p) => (
                        <li key={p.id} className="border-slate-600 rounded-lg border-2 p-6 flex gap-5">
                            <div className="flex gap-5">
                                <img src={p.urlImage} alt={`Foto del producto ${p.name}`} className="max-w-30" />
                                <div>
                                    <div className="flex gap-5">
                                        <p className="text-xl font-semibold">{p.name}</p>
                                        <p className="text-xl font-semibold">{formatPrice(p.price)}</p>
                                    </div>
                                    <div className="flex gap-4 justify-center mt-5">
                                        <p className="text-green-700 text-xs rounded bg-slate-200 p-1">Llega mañana</p>
                                        <p className="text-green-700 text-xs border rounded bg-slate-200 p-1">
                                            Retiro en tienda
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </li>
                    ))}
            </ul>
        </div>
    );
}
export default CartView;
