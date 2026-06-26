export interface GeoapifyResponse {
    features: GeoapifyFeature[];
}

export interface GeoapifyFeature {
    geometry: {
        coordinates: [number, number];
    };
    properties: {
        place_id: string;
        formatted: string;
        lat: number;
        lon: number;
        country: string;
    };
}
