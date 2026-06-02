import type { ProductDetail } from "@/types/productType";
import { useForm } from "react-hook-form";
import ErrorsMessage from "../ErrorsMessage";
import Spinner from "../Spinner";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateProduct } from "@/services/productService";
import { toast } from "react-toastify";
import type { Dispatch } from "react";

type Props = {
    product: ProductDetail | undefined;
    handleCloseModal: () => void;
    setIsEditMode: Dispatch<React.SetStateAction<boolean>>;
};

function EditProductForm({ product, handleCloseModal, setIsEditMode }: Props) {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<ProductDetail>({ defaultValues: product });

    const queryClient = useQueryClient();

    const { mutate, isPending } = useMutation({
        mutationFn: updateProduct,
        onError: () => {
            toast.error("No se pudo actualizar el producto");
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["productInventoryDetail"] });
            queryClient.invalidateQueries({ queryKey: ["productsInventory"] });
            toast.success("Producto actualizado correctamente");
            reset();
            setIsEditMode(false);
        },
    });

    const handleEditProduct = (formData: ProductDetail) => {
        mutate(formData);
    };

    return (
        <form
            onSubmit={handleSubmit(handleEditProduct)}
            className="flex flex-col space-y-6 border rounded-xl p-4"
        >
            <div className="flex flex-col gap-2">
                <label htmlFor="urlImage" className="font-semibold">
                    URL Imagen
                </label>
                <input
                    type="text"
                    placeholder="Ingrese la url del producto"
                    id="urlImage"
                    className="border rounded p-2 placeholder-[#607B8F]"
                    {...register("urlImage", {
                        pattern: {
                            value: /^https?:\/\/[^\s/$.?#].[^\s]*$/i,
                            message:
                                "Debe ser una URL válida (http/https) y terminar en una extensión de imagen (.jpg, .png, .webp)",
                        },
                    })}
                />
                {errors.urlImage && <ErrorsMessage>{errors.urlImage.message}</ErrorsMessage>}
            </div>
            <div className="flex flex-col gap-2">
                <label htmlFor="quantity" className="font-semibold">
                    Cantidad
                </label>
                <input
                    type="number"
                    placeholder="Ingrese la cantidad del producto"
                    id="quantity"
                    className="border rounded p-2 placeholder-[#607B8F]"
                    {...register("quantity", {
                        min: {
                            value: 0,
                            message: "La cantidad no puede ser menor a 0",
                        },
                        valueAsNumber: true,
                        validate: (value) =>
                            Number.isInteger(value) || "La cantidad debe ser un número entero",
                    })}
                />
                {errors.quantity && <ErrorsMessage>{errors.quantity.message}</ErrorsMessage>}
            </div>
            <div className="flex flex-col gap-2">
                <label htmlFor="price" className="font-semibold">
                    Precio
                </label>
                <input
                    type="number"
                    placeholder="Ingrese el precio del producto"
                    id="price"
                    className="border rounded p-2 placeholder-[#607B8F]"
                    {...register("price", {
                        min: {
                            value: 0,
                            message: "El precio no puede ser menor a 0",
                        },
                        valueAsNumber: true,
                        validate: (value) =>
                            Number.isInteger(value) || "La cantidad debe ser un número entero",
                    })}
                />
                {errors.price && <ErrorsMessage>{errors.price.message}</ErrorsMessage>}
            </div>
            <div className="flex flex-col gap-2">
                <label htmlFor="name" className="font-semibold">
                    Nombre
                </label>
                <input
                    type="text"
                    placeholder="Ingrese el nombre del producto"
                    id="name"
                    className="border rounded p-2 placeholder-[#607B8F]"
                    {...register("name", {
                        pattern: {
                            value: /^[a-zA-Z0-9áéíóúüñÁÉÍÓÚÜÑ\s.,()_/\-"'%+*]+$/,
                            message: "El nombre contiene caracteres no permitidos (evite usar < o >)",
                        },
                    })}
                />
                {errors.name && <ErrorsMessage>{errors.name.message}</ErrorsMessage>}
            </div>
            <div className="flex flex-col gap-2">
                <label htmlFor="brand" className="font-semibold">
                    Marca
                </label>
                <input
                    type="text"
                    placeholder="Ingrese la marca del producto"
                    id="brand"
                    className="border rounded p-2 placeholder-[#607B8F]"
                    {...register("brand", {
                        pattern: {
                            value: /^[a-zA-Z0-9áéíóúüñÁÉÍÓÚÜÑ\s.,()_/\-"'%+*]+$/,
                            message: "La marca contiene caracteres no permitidos (evite usar < o >)",
                        },
                    })}
                />
                {errors.brand && <ErrorsMessage>{errors.brand.message}</ErrorsMessage>}
            </div>
            <div className="flex flex-col gap-2">
                <label htmlFor="model" className="font-semibold">
                    Modelo
                </label>
                <input
                    type="text"
                    placeholder="Ingrese el modelo del producto"
                    id="model"
                    className="border rounded p-2 placeholder-[#607B8F]"
                    {...register("model", {
                        pattern: {
                            value: /^[a-zA-Z0-9áéíóúüñÁÉÍÓÚÜÑ\s.,()_/\-"'%+*]+$/,
                            message: "El modelo contiene caracteres no permitidos (evite usar < o >)",
                        },
                    })}
                />
                {errors.model && <ErrorsMessage>{errors.model.message}</ErrorsMessage>}
            </div>
            <div className="flex flex-col gap-2">
                <label htmlFor="origin" className="font-semibold">
                    Origen
                </label>
                <input
                    type="text"
                    placeholder="Ingrese el origen del producto"
                    id="origin"
                    className="border rounded p-2 placeholder-[#607B8F]"
                    {...register("origin", {
                        pattern: {
                            value: /^[a-zA-Z0-9áéíóúüñÁÉÍÓÚÜÑ\s.,()_/\-"'%+*]+$/,
                            message: "El origen contiene caracteres no permitidos (evite usar < o >)",
                        },
                    })}
                />
                {errors.origin && <ErrorsMessage>{errors.origin.message}</ErrorsMessage>}
            </div>
            <div className="flex flex-col gap-2">
                <label htmlFor="usefulLife" className="font-semibold">
                    Vida útil
                </label>
                <input
                    type="text"
                    placeholder="Ingrese la vida útil del producto"
                    id="usefulLife"
                    className="border rounded p-2 placeholder-[#607B8F]"
                    {...register("usefulLife", {
                        pattern: {
                            value: /^[a-zA-Z0-9áéíóúüñÁÉÍÓÚÜÑ\s.,()_/\-"'%+*]+$/,
                            message:
                                "El campo de la vida útil contiene caracteres no permitidos (evite usar < o >)",
                        },
                    })}
                />
                {errors.usefulLife && <ErrorsMessage>{errors.usefulLife.message}</ErrorsMessage>}
            </div>
            <div className="flex flex-col gap-2">
                <label htmlFor="description" className="font-semibold">
                    Descripción
                </label>
                <textarea
                    placeholder="Ingrese la vida útil del producto"
                    id="description"
                    className="border rounded p-2 placeholder-[#607B8F]"
                    rows={6}
                    {...register("description", {
                        pattern: {
                            value: /^[a-zA-Z0-9áéíóúüñÁÉÍÓÚÜÑ\s.,()_/\-"'%+*]+$/,
                            message: "La descripción contiene caracteres no permitidos (evite usar < o >)",
                        },
                    })}
                ></textarea>
                {errors.description && <ErrorsMessage>{errors.description.message}</ErrorsMessage>}
            </div>

            <div className="mt-6 flex justify-end gap-10">
                <button
                    className="bg-slate-800 hover:bg-slate-900 text-white font-bold px-4 py-2 rounded-lg cursor-pointer transition-colors"
                    disabled={isPending}
                >
                    {isPending ? <Spinner /> : "Editar"}
                </button>
                <button
                    type="button"
                    onClick={handleCloseModal}
                    className="bg-slate-800 hover:bg-slate-900 text-white font-bold px-4 py-2 rounded-lg cursor-pointer transition-colors"
                    disabled={isPending}
                >
                    Cerrar
                </button>
            </div>
        </form>
    );
}
export default EditProductForm;
