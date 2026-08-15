import CreateProductForm from "@/components/inventory/CreateProductForm";
import EditProductForm from "@/components/inventory/EditProductForm";
import TableProducts from "@/components/inventory/TableProducts";
import Spinner from "@/components/Spinner";
import { getProduct } from "@/services/productService";
import type { ProductDetail } from "@/types/productType";
import { formatDateTime } from "@/utils/formatDate";
import { formatPrice } from "@/utils/formatPrice";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

function InventoryView() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isModalCreateOpen, setIsModalCreateOpen] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);
    const [productId, setProductId] = useState<ProductDetail["id"] | null>(null);

    const { data, isLoading, isError } = useQuery({
        queryKey: ["productInventoryDetail", productId],
        queryFn: () => getProduct(productId!),
        retry: false,
        enabled: isModalOpen && productId !== null,
    });

    const handleOpenModal = (id: ProductDetail["id"]) => {
        setProductId(id);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setIsEditMode(false);
        setProductId(null);
    };

    return (
        <div className="mt-20 flex flex-col items-center gap-10">
            <h2 className="text-5xl font-bold">Inventario</h2>

            <button
                className="bg-[#d08700] hover:bg-[#b87700] text-black rounded-xl px-4 py-2 font-semibold cursor-pointer transition-colors"
                type="button"
                onClick={() => setIsModalCreateOpen(true)}
            >
                Agregar Producto
            </button>

            <TableProducts handleOpenModal={handleOpenModal} />

            {isModalCreateOpen && <CreateProductForm setIsModalCreateOpen={setIsModalCreateOpen} />}

            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 animate-fade-in">
                    <div className="bg-[#C4E2F5] p-6 rounded-xl max-w-4xl w-full shadow-2xl mx-4 max-h-[90vh] overflow-auto">
                        <div className="flex justify-between items-center border-b border-slate-300 pb-3 mb-4">
                            <h3 className="text-2xl font-bold text-slate-800">
                                {isEditMode ? "Editar Producto" : "Detalles del Producto"}
                            </h3>
                            <button
                                type="button"
                                onClick={handleCloseModal}
                                className="text-slate-500 hover:text-slate-800 text-2xl font-bold cursor-pointer"
                            >
                                &times;
                            </button>
                        </div>

                        {isLoading && (
                            <div className="py-12 flex justify-center">
                                <Spinner />
                            </div>
                        )}

                        {!isLoading && isError && (
                            <div className="py-8 text-center text-red-600 font-semibold">
                                Ocurrió un error al cargar la información del producto.
                            </div>
                        )}

                        {!isLoading && !isError && !data && (
                            <div className="py-8 text-center text-slate-600">
                                No se encontraron detalles para este producto.
                            </div>
                        )}

                        {!isLoading && !isError && data && isEditMode && (
                            <EditProductForm
                                product={data}
                                handleCloseModal={handleCloseModal}
                                setIsEditMode={setIsEditMode}
                            />
                        )}

                        {!isLoading && !isError && data && !isEditMode && (
                            <>
                                <div className="space-y-3 text-slate-700">
                                    <div className="flex justify-between items-start gap-4">
                                        <div className="flex flex-col gap-2">
                                            {data.urlImage && (
                                                <img
                                                    className="max-w-80 h-auto rounded-lg shadow-sm"
                                                    src={data.urlImage}
                                                    alt={data.name ?? "Imagen del producto"}
                                                />
                                            )}
                                            <p className="break-all">
                                                <span className="font-bold text-slate-800">URL imagen: </span>
                                                {data.urlImage}
                                            </p>
                                        </div>
                                        <button
                                            className="bg-slate-800 hover:bg-slate-900 text-white font-bold px-4 py-2 rounded-lg cursor-pointer transition-colors"
                                            onClick={() => setIsEditMode(true)}
                                        >
                                            Editar
                                        </button>
                                    </div>

                                    <p>
                                        <span className="font-bold text-slate-800">ID:</span> {data.id}
                                    </p>
                                    <p>
                                        <span className="font-bold text-slate-800">Cantidad:</span> {data.stock}
                                    </p>
                                    <p>
                                        <span className="font-bold text-slate-800">Precio:</span>{" "}
                                        {data.price ? formatPrice(data.price) : "N/A"}
                                    </p>
                                    <p>
                                        <span className="font-bold text-slate-800">Nombre:</span> {data.name}
                                    </p>
                                    <p>
                                        <span className="font-bold text-slate-800">Marca:</span> {data.brand}
                                    </p>
                                    <p>
                                        <span className="font-bold text-slate-800">Modelo:</span> {data.model}
                                    </p>
                                    <p>
                                        <span className="font-bold text-slate-800">Origen:</span> {data.origin}
                                    </p>
                                    <p>
                                        <span className="font-bold text-slate-800">Vida útil:</span> {data.usefulLife}
                                    </p>
                                    <p>
                                        <span className="font-bold text-slate-800">Creado:</span>{" "}
                                        {data.createdAt ? formatDateTime(data.createdAt) : "N/A"}
                                    </p>
                                    <p>
                                        <span className="font-bold text-slate-800">Actualizado:</span>{" "}
                                        {data.updatedAt ? formatDateTime(data.updatedAt) : "N/A"}
                                    </p>
                                    <p>
                                        <span className="font-bold text-slate-800">Descripción:</span>{" "}
                                        {data.description}
                                    </p>
                                </div>

                                <div className="mt-6 flex justify-end">
                                    <button
                                        type="button"
                                        onClick={handleCloseModal}
                                        className="bg-slate-800 hover:bg-slate-900 text-white font-bold px-4 py-2 rounded-lg cursor-pointer transition-colors"
                                    >
                                        Cerrar
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

export default InventoryView;
