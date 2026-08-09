import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { useCart } from "@/hooks/useCart";
import { buildProdCartItem } from "../helpers/helper";
import { CartProvider } from "@/context/CartProvider";
import { DeliveryOptions } from "@/types/productType";

function TestConsumer() {
    const { state, dispatch, totalProducts, totalIVA, totalDelivery, total } = useCart();

    const mockItem = buildProdCartItem();

    return (
        <div>
            <div data-testid="cart-count">{state.cart.length}</div>
            <div data-testid="option">{state.option}</div>
            <div data-testid="total-products">{totalProducts}</div>
            <div data-testid="total-iva">{totalIVA}</div>
            <div data-testid="total-delivery">{totalDelivery}</div>
            <div data-testid="total">{total}</div>

            <button
                onClick={() =>
                    dispatch({
                        type: "add-to-cart",
                        payload: { newItem: mockItem },
                    })
                }
            >
                Add Item
            </button>

            <button
                onClick={() =>
                    dispatch({
                        type: "set-delivery-address",
                        payload: {
                            address: "Alameda 12",
                            coordinates: [-33.444, -70.653],
                        },
                    })
                }
            >
                Set Address
            </button>
        </div>
    );
}

describe("CartProvider", () => {
    const renderCartProvider = () => {
        return render(
            <CartProvider>
                <TestConsumer />
            </CartProvider>,
        );
    };

    it("should initialize with default values when cart is empty and no address is set", () => {
        renderCartProvider();

        expect(screen.getByTestId("cart-count")).toHaveTextContent("0");
        expect(screen.getByTestId("option")).toHaveTextContent(DeliveryOptions.PICKUP_DELIVERY);
        expect(screen.getByTestId("total-products")).toHaveTextContent("0");
        expect(screen.getByTestId("total-iva")).toHaveTextContent("0");
        expect(screen.getByTestId("total-delivery")).toHaveTextContent("0");
        expect(screen.getByTestId("total")).toHaveTextContent("0");
    });

    it("should calculate totalProducts, totalIVA, and total correctly when items are in cart", () => {
        renderCartProvider();

        const addButton = screen.getByText("Add Item");
        fireEvent.click(addButton);

        expect(screen.getByTestId("cart-count")).toHaveTextContent("1");
        expect(screen.getByTestId("total-products")).toHaveTextContent("45990");
        expect(screen.getByTestId("total-iva")).toHaveTextContent("8738.1");
        expect(screen.getByTestId("total-delivery")).toHaveTextContent("0");
        expect(screen.getByTestId("total")).toHaveTextContent("54728.1");
    });

    it("should set totalDelivery to 3500 when deliveryAddress is present", () => {
        renderCartProvider();

        const addAddressButton = screen.getByText("Set Address");
        fireEvent.click(addAddressButton);

        expect(screen.getByTestId("total-delivery")).toHaveTextContent("3500");
        expect(screen.getByTestId("total")).toHaveTextContent("3500");
    });

    it("should include delivery fee into the final total along with products and IVA", () => {
        renderCartProvider();

        fireEvent.click(screen.getByText("Add Item"));
        fireEvent.click(screen.getByText("Set Address"));

        expect(screen.getByTestId("total-products")).toHaveTextContent("45990");
        expect(screen.getByTestId("total-iva")).toHaveTextContent("8738.1");
        expect(screen.getByTestId("total-delivery")).toHaveTextContent("3500");
        expect(screen.getByTestId("total")).toHaveTextContent("58228.1");
    });
});
