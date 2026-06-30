import ErrorsMessage from "@/components/ErrorsMessage";
import { useCart } from "@/hooks/useCart";
import { searchAddress } from "@/services/mapService";
import type { GeoapifyFeature } from "@/types/mapType";
import { DeliveryOptions, type DeliveryForm } from "@/types/productType";
import { LucideStore, LucideTruck } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { MapContainer, TileLayer, Marker, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import icon from "leaflet/dist/images/marker-icon.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";
import { toast } from "react-toastify";
import PaymentSummary from "@/components/product/PaymentSummary";
import { useNavigate } from "react-router-dom";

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
    const navigate = useNavigate();
    const [suggestions, setSuggestions] = useState<GeoapifyFeature[]>([]);
    const { state, dispatch } = useCart();
    const [coordinates, setCoordinates] = useState<[number, number]>(
        state.deliveryAddress?.coordinates || [-33.4489, -70.6693],
    );
    const previousOptionRef = useRef(state.option);

    const initialValues: DeliveryForm = {
        address: state.deliveryAddress?.address || "",
    };
    const {
        register,
        setValue,
        formState: { errors },
    } = useForm<DeliveryForm>({
        defaultValues: initialValues,
    });

    const searchLocation = (place: GeoapifyFeature) => {
        const [lng, lat] = place.geometry.coordinates;

        setCoordinates([lat, lng]);

        setValue("address", place.properties.formatted);

        dispatch({
            type: "set-delivery-address",
            payload: {
                address: place.properties.formatted,
                coordinates: [lat, lng],
            },
        });

        toast.success("Dirección agregada con éxito");

        setSuggestions([]);
    };

    const handleAddressChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const value = event.target.value;

        if (value.trim().length < 3) {
            setSuggestions([]);
            return;
        }

        try {
            const result = await searchAddress(value);
            setSuggestions(result);
        } catch (error) {
            console.error(error);
            setSuggestions([]);
        }
    };

    const handleContinuePurchase = () => {
        if (
            state.option === DeliveryOptions.PICKUP_DELIVERY ||
            (state.option === DeliveryOptions.HOME_DELIVERY && state.deliveryAddress)
        ) {
            navigate("/products/payment");
        } else {
            toast.warning("Debe seleccionar la dirección de entrega");
        }
    };

    useEffect(() => {
        if (previousOptionRef.current !== state.option) {
            previousOptionRef.current = state.option;

            dispatch({
                type: "set-delivery-address",
                payload: null,
            });

            setValue("address", "");
        }
    }, [state.option, dispatch, setValue, state.deliveryAddress]);

    return (
        <>
            <h6 className="text-2xl my-10">Elige como quieres recibir tu producto</h6>
            <div className="grid grid-cols-12 gap-5">
                <div className="col-span-8">
                    <div className="flex flex-col gap-5">
                        <button
                            type="button"
                            className=" border rounded-xl p-5 cursor-pointer w-full"
                            onClick={() => {
                                dispatch({
                                    type: "set-option-delivery",
                                    payload: { option: DeliveryOptions.PICKUP_DELIVERY },
                                });
                            }}
                        >
                            <div className="flex gap-2">
                                <p className=" font-semibold flex gap-4 items-center  select-none">
                                    <LucideStore size={20} />
                                    <span>Retiro en tienda</span>
                                </p>
                            </div>
                            {state.option === DeliveryOptions.PICKUP_DELIVERY && (
                                <div className="flex items-center gap-6 mt-10">
                                    <img
                                        src="/location.png"
                                        alt="Ubicación sucursal"
                                        className="max-w-96 rounded-2xl"
                                    />
                                    <h5 className="flex flex-col">
                                        Dirección de la sucursal{" "}
                                        <span className="font-semibold text-lg">
                                            Av. Libertador Bernardo O'Higgins (Alameda) a la altura de Amunátegui y
                                            Teatinos
                                        </span>
                                    </h5>
                                </div>
                            )}
                        </button>
                        <div
                            className="border rounded-xl p-5 cursor-pointer w-full"
                            onClick={() =>
                                dispatch({
                                    type: "set-option-delivery",
                                    payload: { option: DeliveryOptions.HOME_DELIVERY },
                                })
                            }
                        >
                            <div className="flex gap-2">
                                <p className="font-semibold flex gap-4 items-center select-none">
                                    <LucideTruck size={20} />
                                    <span>Envío a domicilio</span>
                                </p>
                            </div>
                            {state.option === DeliveryOptions.HOME_DELIVERY && (
                                <form className="mt-10">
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
                                                onChange: handleAddressChange,
                                            })}
                                        />
                                        {errors.address && <ErrorsMessage>{errors.address.message}</ErrorsMessage>}
                                        {suggestions.length > 0 && (
                                            <ul className="border border-gray-300 rounded-lg bg-[#F3E4C9] shadow mt-1 max-h-60 overflow-y-auto">
                                                {suggestions.map((place) => (
                                                    <li
                                                        key={place.properties.place_id}
                                                        className="p-2 hover:bg-gray-100 cursor-pointer text-[#0A2947]"
                                                        onClick={() => {
                                                            searchLocation(place);
                                                        }}
                                                    >
                                                        {place.properties.formatted}
                                                    </li>
                                                ))}
                                            </ul>
                                        )}

                                        <div className="w-full h-80 mt-4 rounded-xl overflow-hidden border border-gray-200 z-10">
                                            <MapContainer
                                                center={coordinates}
                                                zoom={16}
                                                style={{ height: "100%", width: "100%" }}
                                            >
                                                <TileLayer
                                                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                                    attribution="&copy; OpenStreetMap contributors"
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

                <PaymentSummary handleContinuePurchase={handleContinuePurchase} />
            </div>
        </>
    );
}
export default DeliveryView;
