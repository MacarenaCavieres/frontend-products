import MainSectionProductDetail from "@/components/product/MainSectionProductDetail";
import SpecificationProductDetail from "@/components/product/SpecificationProductDetail";
import { getProduct } from "@/services/productService";
import { useQuery } from "@tanstack/react-query";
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
            <div className="max-w-6xl">
                <MainSectionProductDetail data={data} />

                <SpecificationProductDetail data={data} />
            </div>
        );
}
export default ProductDetailView;
