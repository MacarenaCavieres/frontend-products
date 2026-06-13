import ConfirmModal from "@/components/users/ConfirmModal";
import TableUsers from "@/components/users/TableUsers";
import { assignSupervisor, removeUser } from "@/services/userService";
import type { User } from "@/types/authType";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "react-toastify";

function UsersAdminView() {
    const [isModalConfirmOpen, setIsModalConfirmOpen] = useState(false);
    const [isModalDeleteOpen, setIsModalDeleteOpen] = useState(false);
    const [user, setUser] = useState<User>();

    const queryClient = useQueryClient();
    const { mutate: mutateConfirm, isPending: isPendingConfirm } = useMutation({
        mutationFn: assignSupervisor,
        onError: (response) => {
            toast.error(`No se pudo asignar el rol al usuario ${response.message}`);
        },
        onSuccess: () => {
            toast.success("Rol asignado correctamente");
            queryClient.invalidateQueries({ queryKey: ["users"] });
            handleCloseModal();
        },
    });

    const { mutate: mutateDelete, isPending: isPendingDelete } = useMutation({
        mutationFn: removeUser,
        onError: (response) => {
            toast.error(`No se pudo eliminar usuario; ${response.message}`);
        },
        onSuccess: () => {
            toast.success("Usuario eliminado correctamente");
            queryClient.invalidateQueries({ queryKey: ["users"] });
            handleCloseModal();
        },
    });

    const handleAssignRole = () => {
        if (user?.id) {
            mutateConfirm(user?.id);
        }
    };

    const handleDeleteUser = () => {
        if (user?.id) {
            mutateDelete(user?.id);
        }
    };

    const handleOpenConfirmModal = (user: User) => {
        setIsModalConfirmOpen(true);
        setUser(user);
    };

    const handleOpenDeleteModal = (user: User) => {
        setIsModalDeleteOpen(true);
        setUser(user);
    };

    const handleCloseModal = () => {
        setIsModalConfirmOpen(false);
        setIsModalDeleteOpen(false);
    };

    return (
        <div className="mt-20">
            <h4 className="text-center text-5xl font-semibold mb-20">Usuarios</h4>
            <TableUsers handleOpenConfirmModal={handleOpenConfirmModal} handleOpenDeleteModal={handleOpenDeleteModal} />
            {isModalConfirmOpen ? (
                <ConfirmModal
                    user={user}
                    isPending={isPendingConfirm}
                    title="Confirmar Asignación de Rol"
                    text="¿Esta seguro que quiere asignarle el rol a este usuario?"
                    button="Confirmar"
                    handleCloseModal={handleCloseModal}
                    handleAssignRole={handleAssignRole}
                />
            ) : (
                isModalDeleteOpen && (
                    <ConfirmModal
                        user={user}
                        isPending={isPendingDelete}
                        title="Confirmar eliminación de usuario"
                        text="¿Esta seguro que quiere eliminar este usuario?"
                        button="Eliminar"
                        handleCloseModal={handleCloseModal}
                        handleDeleteUser={handleDeleteUser}
                    />
                )
            )}
        </div>
    );
}
export default UsersAdminView;
