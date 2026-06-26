import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";
import { formatPrice } from "@/utils/formatPrice";
import { LucideCircleChevronDown, LucideCircleChevronUp, LucideShoppingCart } from "lucide-react";
import { useNavigate } from "react-router-dom";

function CartView() {
    const { state, dispatch, totalProducts, totalIVA, total } = useCart();
    const { token } = useAuth();
    const navigate = useNavigate();

    const numOfArticles = state.cart.reduce((total, item) => item.quantity + total, 0);

    const handleContinuePurchase = () => {
        if (token) {
            navigate("/products/delivery");
        } else {
            navigate("/auth/login", { state: { from: "/products/cart" } });
        }
    };

    return (
        <>
            <div className="flex gap-2 items-center">
                <LucideShoppingCart size={48} />
                <h3 className="text-3xl font-bold my-14">Carrito</h3>
            </div>
            {numOfArticles > 0 ? (
                <div className="grid grid-cols-12 gap-5">
                    <ul className="col-span-8 flex flex-col space-y-1">
                        {state.cart.length > 0 &&
                            state.cart.map((p) => (
                                <li key={p.id} className="border-slate-600 rounded-lg border-2 p-6 flex gap-5 w-full">
                                    <div className="flex gap-5 w-full">
                                        <img
                                            src={p.urlImage}
                                            alt={`Foto del producto ${p.name}`}
                                            className="max-w-30"
                                        />
                                        <div className="flex-1">
                                            <div className="flex w-full">
                                                <p className="text-xl font-semibold">{p.name}</p>
                                                <p className="text-xl ml-auto whitespace-nowrap pl-4">
                                                    {formatPrice(p.price)}
                                                </p>
                                            </div>

                                            <div className="flex gap-4 justify-center mt-4">
                                                <p className="text-green-700 text-xs rounded bg-slate-200 p-1">
                                                    Llega mañana
                                                </p>
                                                <p className="text-green-700 text-xs border rounded bg-slate-200 p-1">
                                                    Retiro en tienda
                                                </p>
                                            </div>

                                            <div className="relative flex w-full justify-center items-center mt-5">
                                                <div className="flex flex-col items-center gap-3">
                                                    <div className="flex gap-3 items-center">
                                                        <button
                                                            className="cursor-pointer"
                                                            type="button"
                                                            onClick={() =>
                                                                dispatch({
                                                                    type: "decrease-quantity",
                                                                    payload: { id: p.id },
                                                                })
                                                            }
                                                        >
                                                            <LucideCircleChevronDown size={28} />
                                                        </button>
                                                        <p className="font-semibold">{p.quantity}</p>
                                                        <button
                                                            className="cursor-pointer"
                                                            type="button"
                                                            onClick={() =>
                                                                dispatch({
                                                                    type: "increase-quantity",
                                                                    payload: { id: p.id },
                                                                })
                                                            }
                                                        >
                                                            <LucideCircleChevronUp size={28} />
                                                        </button>
                                                    </div>

                                                    <p className="text-sm text-slate-400">Máx. 5 unidades</p>
                                                </div>

                                                <button
                                                    type="button"
                                                    className="absolute top-0 right-0 text-white rounded-2xl bg-red-900 cursor-pointer p-2 text-sm font-semibold hover:bg-red-800 transition-colors"
                                                    onClick={() =>
                                                        dispatch({ type: "remove-article", payload: { id: p.id } })
                                                    }
                                                >
                                                    Remover artículo
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                            ))}
                    </ul>
                    <div className="col-span-4 rounded-lg bg-[#FFF0BE]/60 p-6 text-slate-950 max-h-72 flex flex-col space-y-3">
                        <p className="font-semibold text-2xl underline">Resumen de la compra</p>
                        <div className="flex justify-between mt-3">
                            <p>
                                Productos (<span>{numOfArticles}</span>)
                            </p>
                            <p>{formatPrice(totalProducts)}</p>
                        </div>
                        <div className="flex justify-between">
                            <p>IVA (19%)</p>
                            <p>{formatPrice(totalIVA)}</p>
                        </div>
                        <hr className="opacity-50" />
                        <div className="flex justify-between">
                            <p>Total</p>
                            <p>{formatPrice(total)}</p>
                        </div>

                        <button
                            className="p-2 rounded-xl bg-[#202940] cursor-pointer uppercase font-bold text-[#FBFBFB]"
                            type="button"
                            onClick={handleContinuePurchase}
                        >
                            Continuar compra
                        </button>
                    </div>
                </div>
            ) : (
                <>
                    <h6 className="text-2xl">Agrega productos a tu carrito</h6>
                </>
            )}
        </>
    );
}
export default CartView;
