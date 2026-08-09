import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";
import { RoleList } from "@/schemas/authSchema";
import { DeliveryOptions, type CartItem } from "@/types/productType";
import Header from "@/components/Header";

vi.mock("@/hooks/useAuth");
vi.mock("@/hooks/useCart");

const mockNavigate = vi.fn();
vi.mock("react-router-dom", async () => {
    const actual = await vi.importActual("react-router-dom");
    return {
        ...actual,
        useNavigate: () => mockNavigate,
    };
});

const mockLogout = vi.fn();

function createAuthMock(overrides?: Partial<ReturnType<typeof useAuth>>): ReturnType<typeof useAuth> {
    return {
        user: null,
        loading: false,
        login: vi.fn(),
        logout: mockLogout,
        roles: [],
        username: null,
        token: null,
        ...overrides,
    };
}

function createCartMock(overrides?: Partial<ReturnType<typeof useCart>>): ReturnType<typeof useCart> {
    return {
        state: {
            cart: [],
            option: DeliveryOptions.PICKUP_DELIVERY,
            deliveryAddress: null,
            paymentSummary: null,
        },
        dispatch: vi.fn(),
        totalProducts: 0,
        totalIVA: 0,
        totalDelivery: 0,
        total: 0,
        ...overrides,
    };
}

describe("Header", () => {
    beforeEach(() => {
        vi.clearAllMocks();

        vi.mocked(useAuth).mockReturnValue(createAuthMock());
        vi.mocked(useCart).mockReturnValue(createCartMock());
    });

    const renderHeader = () => {
        return render(
            <MemoryRouter>
                <Header />
            </MemoryRouter>,
        );
    };

    it("it should render the 'Log In' button when the user is not authenticated", () => {
        renderHeader();

        expect(screen.getByText("Iniciar Sesión")).toBeInTheDocument();
        expect(screen.queryByText("Cerrar Sesión")).not.toBeInTheDocument();
    });

    it("It should display the username and the 'Log Out' button when authenticated", () => {
        vi.mocked(useAuth).mockReturnValue(
            createAuthMock({
                username: "JuanPerez",
            }),
        );

        renderHeader();

        expect(screen.getByText("JuanPerez")).toBeInTheDocument();
        expect(screen.getByText("Cerrar Sesión")).toBeInTheDocument();
        expect(screen.queryByText("Iniciar Sesión")).not.toBeInTheDocument();
    });

    it("It should call logout() and redirect to '/' when clicking 'Log Out'", () => {
        vi.mocked(useAuth).mockReturnValue(
            createAuthMock({
                username: "JuanPerez",
            }),
        );

        renderHeader();

        const logoutBtn = screen.getByText("Cerrar Sesión");
        fireEvent.click(logoutBtn);

        expect(mockLogout).toHaveBeenCalledTimes(1);
        expect(mockNavigate).toHaveBeenCalledWith("/");
    });

    it("It should display the 'Inventory' and 'Users' options for a user with the ROLE_ADMIN role", () => {
        vi.mocked(useAuth).mockReturnValue(
            createAuthMock({
                username: "AdminUser",
                roles: [RoleList.ROLE_ADMIN],
            }),
        );

        renderHeader();

        expect(screen.getByText("Inventario")).toBeInTheDocument();
        expect(screen.getByText("Usuarios")).toBeInTheDocument();
        expect(screen.queryByText("Carrito")).not.toBeInTheDocument();
    });

    it("It should display only the 'Inventory' option for a user with the ROLE_SUPERVISOR role", () => {
        vi.mocked(useAuth).mockReturnValue(
            createAuthMock({
                username: "SupervisorUser",
                roles: [RoleList.ROLE_SUPERVISOR],
            }),
        );

        renderHeader();

        expect(screen.getByText("Inventario")).toBeInTheDocument();
        expect(screen.queryByText("Usuarios")).not.toBeInTheDocument();
        expect(screen.queryByText("Carrito")).not.toBeInTheDocument();
    });

    it("It should calculate and display the total number of products in the cart badge", () => {
        const mockCartItems = [{ quantity: 2 }, { quantity: 3 }] as CartItem[];

        vi.mocked(useCart).mockReturnValue(
            createCartMock({
                state: {
                    cart: mockCartItems,
                    option: DeliveryOptions.PICKUP_DELIVERY,
                    deliveryAddress: null,
                    paymentSummary: null,
                },
            }),
        );

        renderHeader();

        expect(screen.getByText("5")).toBeInTheDocument();
    });

    it("It should display 'My Purchases' only if the user is authenticated and is not an administrator/supervisor", () => {
        vi.mocked(useAuth).mockReturnValue(
            createAuthMock({
                username: "ClienteUser",
                roles: [RoleList.ROLE_USER],
            }),
        );

        renderHeader();

        expect(screen.getByText("Mis Compras")).toBeInTheDocument();
        expect(screen.getByText("Carrito")).toBeInTheDocument();
    });
});
