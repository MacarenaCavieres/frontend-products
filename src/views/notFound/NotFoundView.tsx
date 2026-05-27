import { LucideBug, LucideHeartCrack } from "lucide-react";

function NotFoundView() {
    return (
        <div className="flex justify-center h-screen items-center">
            <div className="text-slate-500 gap-4 flex justify-center mb-3 items-center">
                <LucideBug size={100} className="drop-shadow-xl" />
                <p className="text-slate-500 text-5xl font-bold drop-shadow-xl">Elemento no encontrado</p>
                <LucideHeartCrack size={100} className="drop-shadow-xl" />
            </div>
        </div>
    );
}
export default NotFoundView;
