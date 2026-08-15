import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter, useNavigate } from "react-router-dom";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { useCart } from "@/hooks/useCart";
import { searchAddress } from "@/services/mapService";
import { DeliveryOptions } from "@/types/productType";
import { toast } from "react-toastify";
import DeliveryView from "@/views/products/DeliveryView";

vi.mock("@/hooks/useCart", () => ({
    useCart: vi.fn(),
}));

vi.mock("react-router-dom", async () => {
    const actual = await vi.importActual("react-router-dom");
    return {
        ...actual,
        useNavigate: vi.fn(),
    };
});

vi.mock("@/services/mapService", () => ({
    searchAddress: vi.fn(),
}));

vi.mock("react-toastify", () => ({
    toast: {
        success: vi.fn(),
        warning: vi.fn(),
    },
}));

vi.mock("leaflet", () => ({
    default: {
        icon: vi.fn(),
        point: vi.fn(),
        Marker: {
            prototype: {
                options: {},
            },
        },
    },
}));

vi.mock("react-leaflet", () => ({
    MapContainer: ({ children }: { children: React.ReactNode }) => <div data-testid="map-container">{children}</div>,
    TileLayer: () => <div data-testid="tile-layer" />,
    Marker: () => <div data-testid="map-marker" />,
    useMap: () => ({
        setView: vi.fn(),
    }),
}));

vi.mock("@/components/product/PaymentSummary", () => ({
    default: ({ handleContinuePurchase }: { handleContinuePurchase: () => void }) => (
        <div data-testid="payment-summary">
            <button onClick={handleContinuePurchase}>Continuar Compra Mock</button>
        </div>
    ),
}));

describe("DeliveryView", () => {
    const mockNavigate = vi.fn();
    const mockDispatch = vi.fn();

    const initialCartState = {
        option: DeliveryOptions.PICKUP_DELIVERY,
        deliveryAddress: null,
    };

    beforeEach(() => {
        vi.clearAllMocks();
        vi.mocked(useNavigate).mockReturnValue(mockNavigate);
        vi.mocked(useCart).mockReturnValue({
            state: initialCartState,
            dispatch: mockDispatch,
        } as never);
    });

    const renderDeliveryView = () => {
        return render(
            <MemoryRouter>
                <DeliveryView />
            </MemoryRouter>,
        );
    };

    it("should render delivery options and pickup store address when pickup is selected", () => {
        renderDeliveryView();

        expect(screen.getByText("Elige como quieres recibir tu producto")).toBeInTheDocument();
        expect(screen.getByText("Retiro en tienda")).toBeInTheDocument();
        expect(screen.getByText("Envío a domicilio")).toBeInTheDocument();
        expect(screen.getByText(/Dirección de la sucursal/i)).toBeInTheDocument();
    });

    it("should dispatch 'set-option-delivery' when pickup option is clicked", () => {
        renderDeliveryView();

        const pickupBtn = screen.getByRole("button", { name: /retiro en tienda/i });
        fireEvent.click(pickupBtn);

        expect(mockDispatch).toHaveBeenCalledWith({
            type: "set-option-delivery",
            payload: { option: DeliveryOptions.PICKUP_DELIVERY },
        });
    });

    it("should dispatch 'set-option-delivery' when home delivery option is clicked", () => {
        renderDeliveryView();

        const homeDeliveryContainer = screen.getByText("Envío a domicilio").closest("div");
        if (homeDeliveryContainer) {
            fireEvent.click(homeDeliveryContainer);
        }

        expect(mockDispatch).toHaveBeenCalledWith({
            type: "set-option-delivery",
            payload: { option: DeliveryOptions.HOME_DELIVERY },
        });
    });

    it("should display address input form and map when home delivery option is active", () => {
        vi.mocked(useCart).mockReturnValue({
            state: {
                option: DeliveryOptions.HOME_DELIVERY,
                deliveryAddress: null,
            },
            dispatch: mockDispatch,
        } as never);

        renderDeliveryView();

        expect(screen.getByLabelText(/dirección/i)).toBeInTheDocument();
        expect(screen.getByTestId("map-container")).toBeInTheDocument();
    });

    it("should fetch address suggestions when user types 3 or more characters", async () => {
        const mockSuggestions = [
            {
                properties: {
                    place_id: "1",
                    formatted: "Av. Providencia 1234, Santiago",
                },
                geometry: {
                    coordinates: [-70.61, -33.42],
                },
            },
        ];

        vi.mocked(searchAddress).mockResolvedValue(mockSuggestions as never);
        vi.mocked(useCart).mockReturnValue({
            state: {
                option: DeliveryOptions.HOME_DELIVERY,
                deliveryAddress: null,
            },
            dispatch: mockDispatch,
        } as never);

        renderDeliveryView();

        const addressInput = screen.getByLabelText(/dirección/i);
        fireEvent.change(addressInput, { target: { value: "Providencia" } });

        await waitFor(() => {
            expect(searchAddress).toHaveBeenCalledWith("Providencia");
            expect(screen.getByText("Av. Providencia 1234, Santiago")).toBeInTheDocument();
        });
    });

    it("should dispatch address selection and show success toast when selecting a suggestion", async () => {
        const mockSuggestion = {
            properties: {
                place_id: "1",
                formatted: "Av. Providencia 1234, Santiago",
            },
            geometry: {
                coordinates: [-70.61, -33.42],
            },
        };

        vi.mocked(searchAddress).mockResolvedValue([mockSuggestion] as never);
        vi.mocked(useCart).mockReturnValue({
            state: {
                option: DeliveryOptions.HOME_DELIVERY,
                deliveryAddress: null,
            },
            dispatch: mockDispatch,
        } as never);

        renderDeliveryView();

        const addressInput = screen.getByLabelText(/dirección/i);
        fireEvent.change(addressInput, { target: { value: "Providencia" } });

        const suggestionItem = await screen.findByText("Av. Providencia 1234, Santiago");
        fireEvent.click(suggestionItem);

        expect(mockDispatch).toHaveBeenCalledWith({
            type: "set-delivery-address",
            payload: {
                address: "Av. Providencia 1234, Santiago",
                coordinates: [-33.42, -70.61],
            },
        });
        expect(toast.success).toHaveBeenCalledWith("Dirección agregada con éxito");
    });

    it("should navigate to payment page when continuing with pickup delivery option", () => {
        vi.mocked(useCart).mockReturnValue({
            state: {
                option: DeliveryOptions.PICKUP_DELIVERY,
                deliveryAddress: null,
            },
            dispatch: mockDispatch,
        } as never);

        renderDeliveryView();

        const continueBtn = screen.getByRole("button", { name: /continuar compra mock/i });
        fireEvent.click(continueBtn);

        expect(mockNavigate).toHaveBeenCalledWith("/products/payment");
    });

    it("should navigate to payment page when continuing with home delivery and valid address", () => {
        vi.mocked(useCart).mockReturnValue({
            state: {
                option: DeliveryOptions.HOME_DELIVERY,
                deliveryAddress: {
                    address: "Av. Providencia 1234, Santiago",
                    coordinates: [-33.42, -70.61],
                },
            },
            dispatch: mockDispatch,
        } as never);

        renderDeliveryView();

        const continueBtn = screen.getByRole("button", { name: /continuar compra mock/i });
        fireEvent.click(continueBtn);

        expect(mockNavigate).toHaveBeenCalledWith("/products/payment");
    });

    it("should show warning toast when attempting to continue home delivery without an address", () => {
        vi.mocked(useCart).mockReturnValue({
            state: {
                option: DeliveryOptions.HOME_DELIVERY,
                deliveryAddress: null,
            },
            dispatch: mockDispatch,
        } as never);

        renderDeliveryView();

        const continueBtn = screen.getByRole("button", { name: /continuar compra mock/i });
        fireEvent.click(continueBtn);

        expect(toast.warning).toHaveBeenCalledWith("Debe seleccionar la dirección de entrega");
        expect(mockNavigate).not.toHaveBeenCalled();
    });
});
