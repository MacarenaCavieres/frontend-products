import type { GeoapifyResponse } from "@/types/mapType";

const API_KEY = import.meta.env.VITE_GEOAPIFY_API_KEY;

export async function searchAddress(address: string) {
    const response = await fetch(
        `https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(
            address,
        )}&filter=countrycode:cl&limit=1&apiKey=${API_KEY}`,
    );

    if (!response.ok) {
        throw new Error("Error al buscar la dirección");
    }

    const data: GeoapifyResponse = await response.json();

    return data.features;
}
