import type { ProductDetail } from "@/types/productType";
import { useForm } from "react-hook-form";
import ErrorsMessage from "../ErrorsMessage";

type Props = {
    product: ProductDetail | undefined;
};

function EditProductForm({ product }: Props) {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<ProductDetail>({ defaultValues: product });

    const handleEditProduct = (formData: ProductDetail) => {};

    return (
        <form onSubmit={handleSubmit(handleEditProduct)}>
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
                            value: /^https?:\/\/.+\.(jpg|jpeg|png|webp|gif|avif)(\?.*)?$/i,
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
                            message: "El nombre contiene caracteres no permitidos (evite usar < o >)",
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
                            message: "El nombre contiene caracteres no permitidos (evite usar < o >)",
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
                    placeholder="Ingrese el modelo del producto"
                    id="origin"
                    className="border rounded p-2 placeholder-[#607B8F]"
                    {...register("origin", {
                        pattern: {
                            value: /^[a-zA-Z0-9áéíóúüñÁÉÍÓÚÜÑ\s.,()_/\-"'%+*]+$/,
                            message: "El nombre contiene caracteres no permitidos (evite usar < o >)",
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
                            message: "El nombre contiene caracteres no permitidos (evite usar < o >)",
                        },
                    })}
                />
                {errors.usefulLife && <ErrorsMessage>{errors.usefulLife.message}</ErrorsMessage>}
            </div>
        </form>
    );
}
export default EditProductForm;
