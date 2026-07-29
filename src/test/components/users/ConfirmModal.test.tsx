import ConfirmModal from "@/components/users/ConfirmModal";
import { buildUser } from "@/test/helpers/helper";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

describe("ConfirmModal", () => {
    it("Should display the role assignment confirmation info", () => {
        /**
         * user: User | undefined;
             isPending: boolean;
             title: string;
             text: string;
             button: string;
             handleCloseModal: () => void;

             id: 50,
                     name: "Karina",
                     lastname: "Cepeda",
                     email: "kari@mail.com",
                     roles: [RoleList.ROLE_USER],
                     createdAt: "2026-06-10 19:28:00",
                     updatedAt: "2026-06-10 19:28:00",
         */

        render(
            <ConfirmModal
                user={buildUser()}
                isPending={false}
                title="Confirmar Asignación de Rol"
                text="¿Esta seguro que quiere asignarle el rol a este usuario?"
                button="Confirmar"
                handleCloseModal={vi.fn()}
            />,
        );

        expect(screen.getByText("Nombre: Karina Cepeda")).toBeInTheDocument();
        expect(screen.getByText("Email: kari@mail.com")).toBeInTheDocument();
        expect(screen.getByText("Confirmar Asignación de Rol")).toBeInTheDocument();
        expect(screen.getByText("¿Esta seguro que quiere asignarle el rol a este usuario?")).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Confirmar" })).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Cerrar" })).toBeInTheDocument();
    });

    it("Should display the delete user confirmation info", () => {
        render(
            <ConfirmModal
                user={buildUser()}
                isPending={false}
                title="Confirmar eliminación de usuario"
                text="¿Esta seguro que quiere eliminar este usuario?"
                button="Eliminar"
                handleCloseModal={vi.fn()}
            />,
        );

        expect(screen.getByText("Nombre: Karina Cepeda")).toBeInTheDocument();
        expect(screen.getByText("Email: kari@mail.com")).toBeInTheDocument();
        expect(screen.getByText("Confirmar eliminación de usuario")).toBeInTheDocument();
        expect(screen.getByText("¿Esta seguro que quiere eliminar este usuario?")).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Eliminar" })).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Cerrar" })).toBeInTheDocument();
    });

    it("Should click on the button 'Cerrar'", async () => {
        const handleClose = vi.fn();

        render(
            <ConfirmModal
                user={buildUser()}
                isPending={false}
                title="Confirmar Asignación de Rol"
                text="¿Esta seguro que quiere asignarle el rol a este usuario?"
                button="Confirmar"
                handleCloseModal={handleClose}
            />,
        );

        const button = screen.getByRole("button", { name: "Cerrar" });

        await userEvent.click(button);

        expect(handleClose).toHaveBeenCalledTimes(1);
    });

    it("Should click on the button '&times'", async () => {
        const handleClose = vi.fn();

        render(
            <ConfirmModal
                user={buildUser()}
                isPending={false}
                title="Confirmar Asignación de Rol"
                text="¿Esta seguro que quiere asignarle el rol a este usuario?"
                button="Confirmar"
                handleCloseModal={handleClose}
            />,
        );

        const button = screen.getAllByRole("button");

        await userEvent.click(button[0]);

        expect(handleClose).toHaveBeenCalledTimes(1);
    });

    it("Should click on the button 'Confirmar'", async () => {
        const handleAssignRole = vi.fn();

        render(
            <ConfirmModal
                user={buildUser()}
                isPending={false}
                title="Confirmar Asignación de Rol"
                text="¿Esta seguro que quiere asignarle el rol a este usuario?"
                button="Confirmar"
                handleCloseModal={vi.fn()}
                handleAssignRole={handleAssignRole}
            />,
        );

        const button = screen.getByRole("button", { name: "Confirmar" });

        await userEvent.click(button);

        expect(handleAssignRole).toHaveBeenCalledTimes(1);
    });

    it("Should display the delete user confirmation info", async () => {
        const handleDeleteUser = vi.fn();
        render(
            <ConfirmModal
                user={buildUser()}
                isPending={false}
                title="Confirmar eliminación de usuario"
                text="¿Esta seguro que quiere eliminar este usuario?"
                button="Eliminar"
                handleCloseModal={vi.fn()}
                handleDeleteUser={handleDeleteUser}
            />,
        );

        const button = screen.getByRole("button", { name: "Eliminar" });

        await userEvent.click(button);

        expect(handleDeleteUser).toHaveBeenCalledTimes(1);
    });

    it("Should disabled the buttons when isPending", async () => {
        const handleDeleteUser = vi.fn();
        render(
            <ConfirmModal
                user={buildUser()}
                isPending={true}
                title="Confirmar eliminación de usuario"
                text="¿Esta seguro que quiere eliminar este usuario?"
                button="Eliminar"
                handleCloseModal={vi.fn()}
                handleDeleteUser={handleDeleteUser}
            />,
        );

        const button = screen.getAllByRole("button");
        const xButton = button[0];
        const deleteButton = button[1];
        const closeButton = button[2];

        expect(xButton).toBeDisabled();
        expect(deleteButton).toBeDisabled();
        expect(closeButton).toBeDisabled();
    });
});
