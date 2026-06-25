import ErrorsMessage from "@/components/ErrorsMessage";
import { useCart } from "@/hooks/useCart";
import { deliveryOptions, type DeliveryForm } from "@/types/productType";
import { LucideStore, LucideTruck } from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { MapContainer, TileLayer, Marker, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import icon from "leaflet/dist/images/marker-icon.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";
import { useEffect, useState } from "react";
import { searchAddress } from "@/services/mapService";

const DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: L.point(25, 41),
    iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

function ChangeMapCenter({ center }: { center: [number, number] }) {
    const map = useMap();
    useEffect(() => {
        map.setView(center, 16);
    }, [center, map]);
    return null;
}

function DeliveryView() {
    const [coordinates, setCoordinates] = useState<[number, number]>([-33.4489, -70.6693]);

    const { state, dispatch } = useCart();

    const initialValues: DeliveryForm = {
        address: "",
    };
    const {
        register,
        control,
        formState: { errors },
        handleSubmit,
    } = useForm<DeliveryForm>({ defaultValues: initialValues });

    const addressValue = useWatch({
        control,
        name: "address",
    });

    const searchLocation = async () => {
        if (!addressValue) return;

        const result = await searchAddress(addressValue);

        if (!result.length) {
            alert("No se encontró la dirección");
            return;
        }

        const place = result[0];

        setCoordinates([parseFloat(place.lat), parseFloat(place.lon)]);
    };

    return (
        <div>
            <h6 className="text-2xl my-10">Elige como quieres recibir tu producto</h6>

            <div className="flex flex-col gap-5">
                <button
                    type="button"
                    className=" border rounded-xl p-5 cursor-pointer w-full"
                    onClick={() =>
                        dispatch({ type: "set-option-delivery", payload: { option: deliveryOptions.PICKUP_DELIVERY } })
                    }
                >
                    <div className="flex gap-2">
                        <p className=" font-semibold flex gap-4 items-center  select-none">
                            <LucideStore size={20} />
                            <span>Retiro en tienda</span>
                        </p>
                    </div>
                    {state.option === deliveryOptions.PICKUP_DELIVERY && (
                        <div className="flex items-center gap-6 mt-10">
                            <img src="/location.png" alt="Ubicación sucursal" className="max-w-96 rounded-2xl" />
                            <h5 className="flex flex-col">
                                Dirección de la sucursal{" "}
                                <span className="font-semibold">
                                    Av. Libertador Bernardo O'Higgins (Alameda) a la altura de Amunátegui y Teatinos
                                </span>
                            </h5>
                        </div>
                    )}
                </button>
                <div
                    className="border rounded-xl p-5 cursor-pointer w-full"
                    onClick={() =>
                        dispatch({ type: "set-option-delivery", payload: { option: deliveryOptions.HOME_DELIVERY } })
                    }
                >
                    <div className="flex gap-2">
                        <p className="font-semibold flex gap-4 items-center select-none">
                            <LucideTruck size={20} />
                            <span>Envío a domicilio</span>
                        </p>
                    </div>
                    {state.option === deliveryOptions.HOME_DELIVERY && (
                        <form className="mt-10" onSubmit={handleSubmit(searchLocation)}>
                            <div className="flex flex-col gap-2">
                                <label htmlFor="address" className="font-semibold text-start">
                                    Dirección
                                </label>
                                <input
                                    type="text"
                                    placeholder="Ingrese la dirección de entrega"
                                    id="address"
                                    autoComplete="off"
                                    className="border rounded-lg p-2 placeholder-[#607B8F]"
                                    {...register("address", {
                                        required: "La dirección es obligatoria",
                                        pattern: {
                                            value: /^[a-zA-Z0-9\s.,#°\-/áéíóúÁÉÍÓÚñÑ]+$/,
                                            message:
                                                "Dirección no válida (evita caracteres especiales como @, $, %, etc.)",
                                        },
                                    })}
                                />

                                {errors.address && <ErrorsMessage>{errors.address.message}</ErrorsMessage>}

                                <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded-lg">
                                    Buscar dirección
                                </button>

                                <div className="w-full h-80 mt-4 rounded-xl overflow-hidden border border-gray-200 z-10">
                                    <MapContainer
                                        center={coordinates}
                                        zoom={13}
                                        style={{ height: "100%", width: "100%" }}
                                    >
                                        <TileLayer
                                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                            attribution='&copy; <a href="https://openstreetmap.org">OpenStreetMap</a> contributors'
                                        />
                                        <Marker position={coordinates} />

                                        <ChangeMapCenter center={coordinates} />
                                    </MapContainer>
                                </div>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}
export default DeliveryView;
