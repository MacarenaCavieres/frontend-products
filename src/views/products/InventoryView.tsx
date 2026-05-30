import EditProductForm from "@/components/inventory/EditProductForm";
import Table from "@/components/inventory/Table";
import Spinner from "@/components/Spinner";
import { getProduct } from "@/services/productService";
import type { ProductDetail } from "@/types/productType";
import { formatDateTime } from "@/utils/formatDate";
import { formatPrice } from "@/utils/formatPrice";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

function InventoryView() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);
    const [productId, setProductId] = useState<ProductDetail["id"] | null>(null);

    const { data, isLoading, isError } = useQuery({
        queryKey: ["productInventoryDetail"],
        queryFn: () => getProduct(productId!),
        retry: false,
        enabled: isModalOpen && productId !== null,
    });

    const handleOpenModal = (id: ProductDetail["id"]) => {
        setIsModalOpen(true);
        setProductId(id);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setIsEditMode(false);
    };

    return (
        <div className="mt-20 flex flex-col items-center gap-10">
            <h2 className="text-5xl">Inventario</h2>

            <Table handleOpenModal={handleOpenModal} />

            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 animate-fade-in">
                    <div className="bg-[#C4E2F5] p-6 rounded-xl max-w-4xl w-full shadow-2xl mx-4 max-h-10/12 overflow-auto">
                        <div className="flex justify-between items-center border-b pb-3 mb-4">
                            <h3 className="text-2xl font-bold text-slate-800">Detalles del Producto</h3>
                            <button
                                onClick={handleCloseModal}
                                className="text-slate-400 hover:text-slate-600 text-2xl font-bold cursor-pointer"
                            >
                                &times;
                            </button>
                        </div>
                        {isLoading && !isEditMode ? (
                            <Spinner />
                        ) : !isEditMode && !isLoading ? (
                            <>
                                <div className="space-y-3 text-slate-600">
                                    <div className="flex justify-between">
                                        <div>
                                            <img
                                                className="max-w-80 h-auto"
                                                src={data?.urlImage}
                                                alt={`${data?.name}`}
                                            />
                                            <span className="font-bold text-slate-800">URL imagen: </span>
                                            {data?.urlImage}
                                        </div>
                                        <div>
                                            <button
                                                className="bg-slate-800 hover:bg-slate-900 text-white font-bold px-4 py-2 rounded-lg cursor-pointer transition-colors"
                                                onClick={() => setIsEditMode(true)}
                                            >
                                                Editar
                                            </button>
                                        </div>
                                    </div>

                                    <p>
                                        <span className="font-bold text-slate-800">ID:</span> {data?.id}
                                    </p>
                                    <p>
                                        <span className="font-bold text-slate-800">Cantidad:</span>{" "}
                                        {data?.quantity}
                                    </p>
                                    <p>
                                        <span className="font-bold text-slate-800">precio:</span>{" "}
                                        {data?.price && formatPrice(data.price)}
                                    </p>
                                    <p>
                                        <span className="font-bold text-slate-800">Nombre:</span> {data?.name}
                                    </p>
                                    <p>
                                        <span className="font-bold text-slate-800">Marca:</span> {data?.brand}
                                    </p>
                                    <p>
                                        <span className="font-bold text-slate-800">Modelo:</span>{" "}
                                        {data?.model}
                                    </p>
                                    <p>
                                        <span className="font-bold text-slate-800">Origen:</span>{" "}
                                        {data?.origin}
                                    </p>
                                    <p>
                                        <span className="font-bold text-slate-800">Vida útil:</span>{" "}
                                        {data?.usefulLife}
                                    </p>
                                    <p>
                                        <span className="font-bold text-slate-800">Creado:</span>{" "}
                                        {data?.createdAt && formatDateTime(data?.createdAt)}
                                    </p>
                                    <p>
                                        <span className="font-bold text-slate-800">Actualizado:</span>{" "}
                                        {data?.updatedAt && formatDateTime(data?.updatedAt)}
                                    </p>
                                    <p>
                                        <span className="font-bold text-slate-800">Descripción:</span>{" "}
                                        {data?.description}
                                    </p>
                                </div>
                                <div className="mt-6 flex justify-end">
                                    <button
                                        onClick={() => handleCloseModal}
                                        className="bg-slate-800 hover:bg-slate-900 text-white font-bold px-4 py-2 rounded-lg cursor-pointer transition-colors"
                                    >
                                        Cerrar
                                    </button>
                                </div>
                            </>
                        ) : isEditMode && !isLoading ? (
                            <EditProductForm product={data} />
                        ) : (
                            isError && <p>Hubo un error...</p>
                        )}
                    </div>
                </div>
            )}
            {/* : isModalOpen && !isEditMode && !isLoading ? (
                <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 animate-fade-in">
                    <div className="bg-[#C4E2F5] p-6 rounded-xl max-w-4xl w-full shadow-2xl mx-4 max-h-10/12 overflow-auto">
                        <div className="flex justify-between items-center border-b pb-3 mb-4">
                            <h3 className="text-2xl font-bold text-slate-800">Detalles del Producto</h3>
                            <button
                                onClick={()=>handleCloseModal}
                                className="text-slate-400 hover:text-slate-600 text-2xl font-bold cursor-pointer"
                            >
                                &times;
                            </button>
                        </div>
                        <div className="space-y-3 text-slate-600">
                            <div className="flex justify-between">
                                <div>
                                    <img
                                        className="max-w-80 h-auto"
                                        src={data?.urlImage}
                                        alt={`${data?.name}`}
                                    />
                                    <span className="font-bold text-slate-800">URL imagen: </span>
                                    {data?.urlImage}
                                </div>
                                <div>
                                    <button
                                        className="bg-slate-800 hover:bg-slate-900 text-white font-bold px-4 py-2 rounded-lg cursor-pointer transition-colors"
                                        onClick={() => setIsEditMode(true)}
                                    >
                                        Editar
                                    </button>
                                </div>
                            </div>

                            <p>
                                <span className="font-bold text-slate-800">ID:</span> {data?.id}
                            </p>
                            <p>
                                <span className="font-bold text-slate-800">Cantidad:</span> {data?.quantity}
                            </p>
                            <p>
                                <span className="font-bold text-slate-800">precio:</span>{" "}
                                {data?.price && formatPrice(data.price)}
                            </p>
                            <p>
                                <span className="font-bold text-slate-800">Nombre:</span> {data?.name}
                            </p>
                            <p>
                                <span className="font-bold text-slate-800">Marca:</span> {data?.brand}
                            </p>
                            <p>
                                <span className="font-bold text-slate-800">Modelo:</span> {data?.model}
                            </p>
                            <p>
                                <span className="font-bold text-slate-800">Origen:</span> {data?.origin}
                            </p>
                            <p>
                                <span className="font-bold text-slate-800">Vida útil:</span>{" "}
                                {data?.usefulLife}
                            </p>
                            <p>
                                <span className="font-bold text-slate-800">Creado:</span>{" "}
                                {data?.createdAt && formatDateTime(data?.createdAt)}
                            </p>
                            <p>
                                <span className="font-bold text-slate-800">Actualizado:</span>{" "}
                                {data?.updatedAt && formatDateTime(data?.updatedAt)}
                            </p>
                            <p>
                                <span className="font-bold text-slate-800">Descripción:</span>{" "}
                                {data?.description}
                            </p>
                        </div>
                        <div className="mt-6 flex justify-end">
                            <button
                                onClick={()=>handleCloseModal}
                                className="bg-slate-800 hover:bg-slate-900 text-white font-bold px-4 py-2 rounded-lg cursor-pointer transition-colors"
                            >
                                Cerrar
                            </button>
                        </div>
                    </div>
                </div>
            ) : isModalOpen && isEditMode && !isLoading ? (
                <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 animate-fade-in">
                    <div className="bg-[#C4E2F5] p-6 rounded-xl max-w-md w-full shadow-2xl mx-4">
                        <div className="flex justify-between items-center border-b pb-3 mb-4">
                            <h3 className="text-2xl font-bold text-slate-800">Detalles del Producto</h3>
                            <button
                                onClick={()=>handleCloseModal}
                                className="text-slate-400 hover:text-slate-600 text-2xl font-bold cursor-pointer"
                            >
                                &times;
                            </button>
                        </div>
                        <EditProductForm product={data} />
                    </div>
                </div>
            ) : (
                isModalOpen && isError && <p>Hubo un error...</p>
            )} */}
        </div>
    );
}

export default InventoryView;
