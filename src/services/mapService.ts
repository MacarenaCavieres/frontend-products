export async function searchAddress(query: string) {
    const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
            query,
        )}&addressdetails=1&limit=5`,
    );

    if (!response.ok) {
        throw new Error("Error buscando dirección");
    }

    return response.json();
}
