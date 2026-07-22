import { formatPrice } from "@/utils/formatPrice";

describe("formatPrice", () => {
    it("Should format a number correctly", () => {
        //Arrange
        const num = 1000;
        //Act
        const result = formatPrice(num);
        //Assert
        expect(result).toBe("$1.000");
    });

    it("Should format a string correctly", () => {
        const num = "1000";
        const result = formatPrice(num);
        expect(result).toBe("$1.000");
    });

    it("Should return '' when after transorming the string to a number isNaN", () => {
        const num = "hola";
        const result = formatPrice(num);
        expect(result).toBe("");
    });

    it("Should format a number correctly when the number is 0", () => {
        const num = 0;
        const result = formatPrice(num);
        expect(result).toBe("$0");
    });

    it("Should format a number correctly when the number is too big", () => {
        const num = 10_000_000_000;
        const result = formatPrice(num);
        expect(result).toBe("$10.000.000.000");
    });
});
