import { RoleList } from "@/schemas/authSchema";
import { getUsers } from "@/services/userService";
import type { User } from "@/types/authType";
import { formatDateTime } from "@/utils/formatDate";
import { useQuery } from "@tanstack/react-query";
import { LucideSettings, LucideTrash2 } from "lucide-react";

type Props = {
    handleOpenConfirmModal: (user: User) => void;
    handleOpenDeleteModal: (user: User) => void;
};

function TableUsers({ handleOpenConfirmModal, handleOpenDeleteModal }: Props) {
    const { data, isLoading, isError } = useQuery({
        queryKey: ["users"],
        queryFn: getUsers,
    });

    if (isLoading) return "Cargando...";
    if (isError) return "Hubo un error...";
    if (data)
        return (
            <div className="relative flex flex-col w-full h-full overflow-scroll text-yellow-400 bg-[#093C5D] shadow-md rounded-lg bg-clip-border">
                <table className="w-full text-left table-auto min-w-max text-yellow-400">
                    <thead>
                        <tr className="text-yellow-600 border-b  bg-[#294669]">
                            <th className="p-4">
                                <p className="text-sm leading-none font-normal">ID</p>
                            </th>
                            <th className="p-4">
                                <p className="text-sm leading-none font-normal">Nombre</p>
                            </th>
                            <th className="p-4">
                                <p className="text-sm leading-none font-normal">Precio</p>
                            </th>
                            <th className="p-4">
                                <p className="text-sm leading-none font-normal">Cantidad</p>
                            </th>
                            <th className="p-4">
                                <p className="text-sm leading-none font-normal">Creado</p>
                            </th>
                            <th className="p-4">
                                <p className="text-sm leading-none font-normal">Actualizado</p>
                            </th>
                            <th className="p-4">
                                <p className="text-sm leading-none font-normal"></p>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((u) => (
                            <tr className="hover:text-yellow-600" key={u.id}>
                                <td className="p-4">
                                    <p className="text-sm font-bold">{u.id}</p>
                                </td>
                                <td className="p-4">
                                    <p className="text-sm">
                                        {u.name} {u.lastname}
                                    </p>
                                </td>
                                <td className="p-4">
                                    <p className="text-sm">{u.email}</p>
                                </td>
                                <td className="p-4">
                                    {u.roles.map((r) => (
                                        <p key={r} className="text-sm">
                                            {r}
                                        </p>
                                    ))}
                                </td>
                                <td className="p-4">
                                    <p className="text-sm">{formatDateTime(u.createdAt)}</p>
                                </td>
                                <td className="p-4">
                                    <p className="text-sm">{formatDateTime(u.updatedAt)}</p>
                                </td>
                                <td className="p-4">
                                    <div className="flex gap-5">
                                        <div className="relative group inline-block">
                                            <button
                                                className="font-semibold bg-amber-900 p-2 rounded-xl text-slate-300 hover:cursor-pointer disabled:bg-slate-600 disabled:cursor-auto disabled:text-slate-950"
                                                disabled={u.roles.some((role) => role === RoleList.ROLE_SUPERVISOR)}
                                                type="button"
                                                onClick={() => handleOpenConfirmModal(u)}
                                            >
                                                <div className="flex gap-1 items-center">
                                                    <LucideSettings size={20} />
                                                    Asignar Rol
                                                </div>
                                            </button>

                                            {u.roles.some((role) => role === RoleList.ROLE_SUPERVISOR) && (
                                                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block bg-slate-800 text-white text-xs p-2 rounded shadow-lg whitespace-nowrap z-10">
                                                    El usuario ya tiene este rol
                                                    <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-800"></div>
                                                </div>
                                            )}
                                        </div>
                                        <button
                                            className="font-semibold bg-amber-900 p-2 rounded-xl text-slate-300 hover:cursor-pointer"
                                            type="button"
                                            onClick={() => handleOpenDeleteModal(u)}
                                        >
                                            <div className="flex gap-1 items-center">
                                                <LucideTrash2 size={20} />
                                                Eliminar
                                            </div>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        );
}
export default TableUsers;
