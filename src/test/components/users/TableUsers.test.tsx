import TableUsers from "@/components/users/TableUsers";
import { getUsers } from "@/services/userService";
import { buildUser, buildUserSec } from "@/test/helpers/helper";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

vi.mock("@/services/userService");

const mockedGetAllUsers = vi.mocked(getUsers);

function renderComponent(handleOpenConfirmModal = vi.fn(), handleOpenDeleteModal = vi.fn()) {
    const queryClient = new QueryClient({
        defaultOptions: {
            queries: {
                retry: false,
            },
        },
    });

    return render(
        <QueryClientProvider client={queryClient}>
            <TableUsers handleOpenConfirmModal={handleOpenConfirmModal} handleOpenDeleteModal={handleOpenDeleteModal} />
        </QueryClientProvider>,
    );
}

describe("TableUsers", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it("It should show the user info in the table as the buttons", async () => {
        mockedGetAllUsers.mockResolvedValue([buildUser(), buildUserSec()]);

        renderComponent();

        expect(await screen.findByText("Karina Cepeda")).toBeInTheDocument();
        expect(screen.getByText("Alexandra Kruz")).toBeInTheDocument();
        expect(screen.getByText("50")).toBeInTheDocument();
        expect(screen.getByText("83")).toBeInTheDocument();
        expect(screen.getAllByText("ROLE_USER")[0]).toBeInTheDocument();
        expect(screen.getByText("ROLE_ADMIN")).toBeInTheDocument();
        expect(screen.getAllByRole("button", { name: "Asignar Rol" })[0]).toBeInTheDocument();
        expect(screen.getAllByRole("button", { name: "Eliminar" })[1]).toBeInTheDocument();
    });

    it("Should call handleOpenConfirmModal", async () => {
        mockedGetAllUsers.mockResolvedValue([buildUser()]);
        const handleOpenConfirmModal = vi.fn();

        renderComponent(handleOpenConfirmModal);

        const button = await screen.findByRole("button", {
            name: "Asignar Rol",
        });

        await userEvent.click(button);

        expect(handleOpenConfirmModal).toHaveBeenCalledTimes(1);
        expect(handleOpenConfirmModal).toHaveBeenCalledWith(buildUser());
    });

    it("Should call handleOpenDeleteModal", async () => {
        mockedGetAllUsers.mockResolvedValue([buildUserSec()]);
        const handleOpenDeleteModal = vi.fn();

        renderComponent(undefined, handleOpenDeleteModal);

        const button = await screen.findByRole("button", {
            name: "Eliminar",
        });

        await userEvent.click(button);

        expect(handleOpenDeleteModal).toHaveBeenCalledTimes(1);
        expect(handleOpenDeleteModal).toHaveBeenCalledWith(buildUserSec());
    });

    it("Should show 'Hubo un error...'", async () => {
        mockedGetAllUsers.mockRejectedValue(new Error("Backend error"));

        renderComponent();

        expect(await screen.findByText("Hubo un error...")).toBeInTheDocument();
    });

    it("Should show 'Cargando...'", () => {
        mockedGetAllUsers.mockImplementation(() => new Promise(() => {}));

        renderComponent();

        expect(screen.getByText("Cargando...")).toBeInTheDocument();
    });
});
