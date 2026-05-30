import ProductCard from "@/components/product/ProductCard";
import { getAllProducts } from "@/services/productService";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";

function HomeView() {
    const { data, isLoading, isError } = useQuery({
        queryKey: ["products"],
        queryFn: getAllProducts,
    });

    if (isLoading) return "Cargando...";
    if (isError) return "Hubo un error...";

    if (data)
        return (
            <>
                <div className="text-amber-500 text-5xl text-center font-bold my-10">Products</div>
                <div className="grid grid-cols-3 gap-4 max-w-4xl mx-auto">
                    {data.map((product) => (
                        <Link key={product.id} to={`/products/${product.id}`} className="block">
                            <ProductCard product={product} />
                        </Link>
                    ))}
                </div>
            </>
        );
}
export default HomeView;
