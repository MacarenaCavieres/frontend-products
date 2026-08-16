import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, type Mock } from "vitest";
import { useMutation, useQueryClient, type UseMutationResult } from "@tanstack/react-query";
import { toast } from "react-toastify";
import type { User } from "@/types/authType";
import UsersAdminView from "@/views/users/UsersAdminView";
import { act } from "react";

vi.mock("@tanstack/react-query", () => ({
    useMutation: vi.fn(),
    useQueryClient: vi.fn(),
}));

vi.mock("react-toastify", () => ({
    toast: {
        success: vi.fn(),
        error: vi.fn(),
    },
}));

vi.mock("@/components/users/TableUsers", () => ({
    default: ({
        handleOpenConfirmModal,
        handleOpenDeleteModal,
    }: {
        handleOpenConfirmModal: (user: User) => void;
        handleOpenDeleteModal: (user: User) => void;
    }) => {
        const mockUser: User = { id: 1, name: "John Doe", email: "john@example.com" } as User;
        return (
            <div data-testid="table-users">
                <button data-testid="open-confirm-btn" onClick={() => handleOpenConfirmModal(mockUser)}>
                    Open Assign Modal
                </button>
                <button data-testid="open-delete-btn" onClick={() => handleOpenDeleteModal(mockUser)}>
                    Open Delete Modal
                </button>
            </div>
        );
    },
}));

vi.mock("@/components/users/ConfirmModal", () => ({
    default: ({
        title,
        text,
        button,
        handleCloseModal,
        handleAssignRole,
        handleDeleteUser,
    }: {
        user?: User;
        isPending?: boolean;
        title: string;
        text: string;
        button: string;
        handleCloseModal: () => void;
        handleAssignRole?: () => void;
        handleDeleteUser?: () => void;
    }) => (
        <div data-testid="confirm-modal">
            <h2>{title}</h2>
            <p>{text}</p>
            <button data-testid="modal-action-btn" onClick={handleAssignRole || handleDeleteUser}>
                {button}
            </button>
            <button data-testid="modal-close-btn" onClick={handleCloseModal}>
                Close
            </button>
        </div>
    ),
}));

type AssignRoleMutationResult = UseMutationResult<unknown, Error, number, unknown>;
type DeleteUserMutationResult = UseMutationResult<unknown, Error, number, unknown>;

describe("UsersAdminView Component", () => {
    const mockInvalidateQueries = vi.fn();
    const mockMutateConfirm = vi.fn();
    const mockMutateDelete = vi.fn();

    beforeEach(() => {
        vi.clearAllMocks();

        (useQueryClient as Mock).mockReturnValue({
            invalidateQueries: mockInvalidateQueries,
        });

        (useMutation as Mock).mockReturnValue({
            mutate: vi.fn(),
            isPending: false,
        });
    });

    it("should render the view title and TableUsers component correctly", () => {
        render(<UsersAdminView />);

        expect(screen.getByRole("heading", { name: /usuarios/i })).toBeInTheDocument();
        expect(screen.getByTestId("table-users")).toBeInTheDocument();
        expect(screen.queryByTestId("confirm-modal")).not.toBeInTheDocument();
    });

    it("should open and close the assign role modal", () => {
        render(<UsersAdminView />);

        fireEvent.click(screen.getByTestId("open-confirm-btn"));

        expect(screen.getByTestId("confirm-modal")).toBeInTheDocument();
        expect(screen.getByText("Confirmar Asignación de Rol")).toBeInTheDocument();

        fireEvent.click(screen.getByTestId("modal-close-btn"));

        expect(screen.queryByTestId("confirm-modal")).not.toBeInTheDocument();
    });

    it("should open and close the delete user modal", () => {
        render(<UsersAdminView />);

        fireEvent.click(screen.getByTestId("open-delete-btn"));

        expect(screen.getByTestId("confirm-modal")).toBeInTheDocument();
        expect(screen.getByText("Confirmar eliminación de usuario")).toBeInTheDocument();

        fireEvent.click(screen.getByTestId("modal-close-btn"));

        expect(screen.queryByTestId("confirm-modal")).not.toBeInTheDocument();
    });

    it("should trigger assign role mutation when confirming in assign modal", () => {
        (useMutation as Mock).mockImplementation((options) => {
            if (options?.mutationFn?.name === "assignSupervisor") {
                return { mutate: mockMutateConfirm, isPending: false } as Partial<AssignRoleMutationResult>;
            }
            return { mutate: vi.fn(), isPending: false };
        });

        render(<UsersAdminView />);

        fireEvent.click(screen.getByTestId("open-confirm-btn"));
        fireEvent.click(screen.getByTestId("modal-action-btn"));

        expect(mockMutateConfirm).toHaveBeenCalledWith(1);
    });

    it("should trigger delete user mutation when confirming in delete modal", () => {
        (useMutation as Mock).mockImplementation((options) => {
            if (options?.mutationFn?.name === "removeUser") {
                return { mutate: mockMutateDelete, isPending: false } as Partial<DeleteUserMutationResult>;
            }
            return { mutate: vi.fn(), isPending: false };
        });

        render(<UsersAdminView />);

        fireEvent.click(screen.getByTestId("open-delete-btn"));
        fireEvent.click(screen.getByTestId("modal-action-btn"));

        expect(mockMutateDelete).toHaveBeenCalledWith(1);
    });

    it("should handle assign role onSuccess callback correctly", () => {
        let assignOnSuccess: (() => void) | undefined;

        (useMutation as Mock).mockImplementation((options) => {
            if (!assignOnSuccess && options?.onSuccess) {
                assignOnSuccess = options.onSuccess;
                return { mutate: mockMutateConfirm, isPending: false } as Partial<AssignRoleMutationResult>;
            }
            return { mutate: mockMutateDelete, isPending: false } as Partial<DeleteUserMutationResult>;
        });

        render(<UsersAdminView />);

        fireEvent.click(screen.getByTestId("open-confirm-btn"));

        act(() => {
            if (assignOnSuccess) {
                assignOnSuccess();
            }
        });

        expect(toast.success).toHaveBeenCalledWith("Rol asignado correctamente");
        expect(mockInvalidateQueries).toHaveBeenCalledWith({ queryKey: ["users"] });
        expect(screen.queryByTestId("confirm-modal")).not.toBeInTheDocument();
    });

    it("should handle assign role onError callback correctly", () => {
        let assignOnError: ((error: Error) => void) | undefined;

        (useMutation as Mock).mockImplementation((options) => {
            if (options?.mutationFn?.name === "assignSupervisor") {
                assignOnError = options.onError;
                return { mutate: mockMutateConfirm, isPending: false } as Partial<AssignRoleMutationResult>;
            }
            return { mutate: vi.fn(), isPending: false };
        });

        render(<UsersAdminView />);

        if (assignOnError) {
            assignOnError(new Error("Unauthorized"));
        }

        expect(toast.error).toHaveBeenCalledWith("No se pudo asignar el rol al usuario Unauthorized");
    });

    it("should handle delete user onSuccess callback correctly", () => {
        let deleteOnSuccess: (() => void) | undefined;
        let callCount = 0;

        (useMutation as Mock).mockImplementation((options) => {
            callCount++;
            if (callCount === 2) {
                deleteOnSuccess = options?.onSuccess;
                return { mutate: mockMutateDelete, isPending: false } as Partial<DeleteUserMutationResult>;
            }
            return { mutate: mockMutateConfirm, isPending: false } as Partial<AssignRoleMutationResult>;
        });

        render(<UsersAdminView />);

        fireEvent.click(screen.getByTestId("open-delete-btn"));

        act(() => {
            if (deleteOnSuccess) {
                deleteOnSuccess();
            }
        });

        expect(toast.success).toHaveBeenCalledWith("Usuario eliminado correctamente");
        expect(mockInvalidateQueries).toHaveBeenCalledWith({ queryKey: ["users"] });
        expect(screen.queryByTestId("confirm-modal")).not.toBeInTheDocument();
    });

    it("should handle delete user onError callback correctly", () => {
        let deleteOnError: ((error: Error) => void) | undefined;

        (useMutation as Mock).mockImplementation((options) => {
            if (options?.mutationFn?.name === "removeUser") {
                deleteOnError = options.onError;
                return { mutate: mockMutateDelete, isPending: false } as Partial<DeleteUserMutationResult>;
            }
            return { mutate: vi.fn(), isPending: false };
        });

        render(<UsersAdminView />);

        if (deleteOnError) {
            deleteOnError(new Error("Server Error"));
        }

        expect(toast.error).toHaveBeenCalledWith("No se pudo eliminar usuario; Server Error");
    });
});
