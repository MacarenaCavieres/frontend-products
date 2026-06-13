import type { ProductDetail } from "@/types/productType";
import { formatPrice } from "@/utils/formatPrice";

type Props = {
    product: ProductDetail;
};
function ProductCard({ product }: Props) {
    return (
        <article className="border-2 rounded-xl border-amber-50 overflow-hidden">
            <div className="overflow-hidden">
                <img
                    src={product.urlImage}
                    alt={product.name}
                    className="transition-transform duration-300 ease-in-out hover:scale-110 object-cover w-full h-full"
                />
            </div>
            <p>{product.name}</p>
            <p className="text-right font-bold text-2xl">{formatPrice(product.price)}</p>
        </article>
    );
}
export default ProductCard;
