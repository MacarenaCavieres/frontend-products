import { getUsers } from "@/services/userService";
import { formatDateTime } from "@/utils/formatDate";
import { useQuery } from "@tanstack/react-query";

function TableUsers() {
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
                                <p className="text-sm leading-none font-normal">
                                    ID
                                </p>
                            </th>
                            <th className="p-4">
                                <p className="text-sm leading-none font-normal">
                                    Nombre
                                </p>
                            </th>
                            <th className="p-4">
                                <p className="text-sm leading-none font-normal">
                                    Precio
                                </p>
                            </th>
                            <th className="p-4">
                                <p className="text-sm leading-none font-normal">
                                    Cantidad
                                </p>
                            </th>
                            <th className="p-4">
                                <p className="text-sm leading-none font-normal">
                                    Creado
                                </p>
                            </th>
                            <th className="p-4">
                                <p className="text-sm leading-none font-normal">
                                    Actualizado
                                </p>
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
                                    <p className="text-sm">
                                        {formatDateTime(u.createdAt)}
                                    </p>
                                </td>
                                <td className="p-4">
                                    <p className="text-sm">
                                        {formatDateTime(u.updatedAt)}
                                    </p>
                                </td>
                                <td className="p-4">
                                    <button className="font-semibold bg-amber-900 p-2 rounded-xl text-slate-300 hover:cursor-pointer">
                                        Ver
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        );
}
export default TableUsers;
