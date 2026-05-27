import type { ProductDetail } from "@/types/productType";

type Props = {
    data: ProductDetail;
};
function SpecificationProductDetail({ data }: Props) {
    return (
        <div className="grid grid-cols-2 gap-14 items-stretch mb-20">
            <section className="flex flex-col h-full">
                <h3 className="text-2xl font-bold mb-4">Descripción</h3>
                <p className="leading-tight">{data.description}</p>
            </section>
            <section>
                <h3 className="text-2xl font-bold mb-4">Especificaciones generales</h3>
                <div className="border  rounded-xl overflow-hidden">
                    <table className="w-full text-left border-collapse text-sm">
                        <tbody>
                            <tr className=" border-b">
                                <td className="px-4 py-3 font-semibold text-slate-500 w-1/3">ID</td>
                                <td className="px-4 py-3 text-slate-500">{data.id}</td>
                            </tr>
                            <tr className=" border-b">
                                <td className="px-4 py-3 font-semibold text-slate-500">Marca</td>
                                <td className="px-4 py-3 text-slate-500">{data.brand}</td>
                            </tr>
                            <tr className=" border-b ">
                                <td className="px-4 py-3 font-semibold text-slate-500">Modelo</td>
                                <td className="px-4 py-3 text-slate-500">{data.model}</td>
                            </tr>
                            <tr className=" border-b ">
                                <td className="px-4 py-3 font-semibold text-slate-500">Origen</td>
                                <td className="px-4 py-3 text-slate-500">{data.origin}</td>
                            </tr>
                            <tr className="">
                                <td className="px-4 py-3 font-semibold text-slate-500">Vida Útil</td>
                                <td className="px-4 py-3 text-slate-500">{data.usefulLife}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    );
}
export default SpecificationProductDetail;
