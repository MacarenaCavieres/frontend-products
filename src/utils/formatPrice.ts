export function formatPrice(value: number | string): string {
    const numericValue = typeof value === "string" ? parseInt(value, 10) : value;

    if (isNaN(numericValue)) return "";

    return new Intl.NumberFormat("es-CL", {
        style: "currency",
        currency: "CLP",
        minimumFractionDigits: 0,
    }).format(numericValue);
}
