function Table() {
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
                            <p className="text-sm leading-none font-normal">Descripción</p>
                        </th>
                        <th className="p-4">
                            <p className="text-sm leading-none font-normal">url</p>
                        </th>
                        <th className="p-4">
                            <p className="text-sm leading-none font-normal">Precio</p>
                        </th>
                        <th className="p-4">
                            <p className="text-sm leading-none font-normal">Cantidad</p>
                        </th>
                    </tr>
                </thead>
                <tbody>
                    <tr className="hover:text-yellow-600">
                        <td className="p-4">
                            <p className="text-sm font-bold">Project Alpha</p>
                        </td>
                        <td className="p-4">
                            <p className="text-sm">01/01/2024</p>
                        </td>
                        <td className="p-4">
                            <p className="text-sm">30/06/2024</p>
                        </td>
                        <td className="p-4">
                            <p className="text-sm">John Michael</p>
                        </td>
                        <td className="p-4">
                            <p className="text-sm">$50,000</p>
                        </td>
                        <td className="p-4">
                            <a href="#" className="text-sm font-semibold ">
                                Edit
                            </a>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}
export default Table;
