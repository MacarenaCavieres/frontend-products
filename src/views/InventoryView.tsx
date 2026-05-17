import Table from "@/components/inventory/Table";

function InventoryView() {
    return (
        <div className="mt-5 flex flex-col items-center gap-10">
            <h2 className="text-5xl">Inventario</h2>

            <Table />
        </div>
    );
}

export default InventoryView;
