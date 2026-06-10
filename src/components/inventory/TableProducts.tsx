import { getAllProducts } from "@/services/productService";
import type { ProductDetail } from "@/types/productType";
import { formatDateTime } from "@/utils/formatDate";
import { formatPrice } from "@/utils/formatPrice";
import { useQuery } from "@tanstack/react-query";

type Props = {
    handleOpenModal: (id: ProductDetail["id"]) => void;
};

function Table({ handleOpenModal }: Props) {
    const { data, isLoading, isError } = useQuery({
        queryKey: ["productsInventory"],
        queryFn: getAllProducts,
    });

    if (isLoading) return "Cargando...";
    if (isError) return "Hubo un error...";

    if (data)
        return (
            <div className="relative flex flex-col w-full h-full overflow-scroll text-yellow-400 bg-[#093C5D] shadow-md rounded-lg bg-clip-border">
                <table className="w-full text-left table-auto min-w-max text-yellow-400">
                    <thead>
                        <tr className="text-yellow-600 border-b  bg-[#294669]">
                            <th className="p-4">
                                <p className="text-sm leading-none font-normal">
                                    ID
                                </p>
                            </th>
                            <th className="p-4">
                                <p className="text-sm leading-none font-normal">
                                    Nombre
                                </p>
                            </th>
                            <th className="p-4">
                                <p className="text-sm leading-none font-normal">
                                    Precio
                                </p>
                            </th>
                            <th className="p-4">
                                <p className="text-sm leading-none font-normal">
                                    Cantidad
                                </p>
                            </th>
                            <th className="p-4">
                                <p className="text-sm leading-none font-normal">
                                    Creado
                                </p>
                            </th>
                            <th className="p-4">
                                <p className="text-sm leading-none font-normal">
                                    Actualizado
                                </p>
                            </th>
                            <th className="p-4">
                                <p className="text-sm leading-none font-normal"></p>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((product) => (
                            <tr
                                className="hover:text-yellow-600"
                                key={product.id}
                            >
                                <td className="p-4">
                                    <p className="text-sm font-bold">
                                        {product.id}
                                    </p>
                                </td>
                                <td className="p-4">
                                    <p className="text-sm">{product.name}</p>
                                </td>
                                <td className="p-4">
                                    <p className="text-sm">
                                        {formatPrice(product.price)}
                                    </p>
                                </td>
                                <td className="p-4">
                                    <p className="text-sm">
                                        {product.quantity}
                                    </p>
                                </td>
                                <td className="p-4">
                                    <p className="text-sm">
                                        {formatDateTime(product.createdAt)}
                                    </p>
                                </td>
                                <td className="p-4">
                                    <p className="text-sm">
                                        {formatDateTime(product.updatedAt)}
                                    </p>
                                </td>
                                <td className="p-4">
                                    <button
                                        className="font-semibold bg-amber-900 p-2 rounded-xl text-slate-300 hover:cursor-pointer"
                                        onClick={() =>
                                            handleOpenModal(product.id)
                                        }
                                    >
                                        Ver
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        );
}
export default Table;
