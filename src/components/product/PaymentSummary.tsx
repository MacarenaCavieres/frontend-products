import { useCart } from "@/hooks/useCart";
import { formatPrice } from "@/utils/formatPrice";
import { useLocation } from "react-router-dom";

type Props = {
    handleContinuePurchase: () => void;
};

function PaymentSummary({ handleContinuePurchase }: Props) {
    const { pathname } = useLocation();

    const { state, totalProducts, totalIVA, totalDelivery, total } = useCart();

    const numOfArticles = state.cart.reduce((total, item) => item.quantity + total, 0);

    return (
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
            {pathname === "/products/delivery" && (
                <div className="flex justify-between">
                    <p>Entrega</p>
                    <p>{formatPrice(totalDelivery)}</p>
                </div>
            )}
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
                {pathname === "/products/cart" ? "Continuar compra" : "Pagar"}
            </button>
        </div>
    );
}
export default PaymentSummary;
