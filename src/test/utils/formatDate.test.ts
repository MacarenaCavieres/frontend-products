import { formatDateTime } from "@/utils/formatDate";

describe("formatDateTime", () => {
    it("Should return format date in dd/MM/yyyy hh:mm", () => {
        const date = "2026-06-10 19:28:00";

        const result = formatDateTime(date);

        expect(result).toBe("10/06/2026  19:28");
    });

    it("Should return '' when an empty string is passed", () => {
        const date = "";

        const result = formatDateTime(date);

        expect(result).toBe("");
    });

    it("Should return '' when any string is passed", () => {
        const date = "hola";

        const result = formatDateTime(date);

        expect(result).toBe("");
    });
});
