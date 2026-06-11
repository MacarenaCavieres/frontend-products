import type { User } from "@/types/authType";

type Props = {
    user: User | undefined;
    isPending: boolean;
    title: string;
    text: string;
    button: string;
    handleCloseModal: () => void;
    handleAssignRole?: () => void;
    handleDeleteUser?: () => void;
};

function ConfirmModal({
    user,
    isPending,
    title,
    text,
    button,
    handleCloseModal,
    handleAssignRole,
    handleDeleteUser,
}: Props) {
    return (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-start z-50 animate-fade-in pt-70">
            <div className="bg-[#3c82ad] p-6 rounded-xl max-w-4xl w-full shadow-2xl mx-4 max-h-10/12 overflow-auto">
                <div className="flex justify-between items-center border-b pb-3 mb-4">
                    <h3 className="text-2xl font-bold text-slate-800">{title}</h3>
                    <button
                        type="button"
                        className="text-slate-400 hover:text-slate-600 text-2xl font-bold cursor-pointer"
                        onClick={handleCloseModal}
                        disabled={isPending}
                    >
                        &times;
                    </button>
                </div>

                <p className="text-slate-950 text-xl font-semibold mt-5">{text}</p>
                <div className="text-slate-800 font-semibold my-5 mb-14">
                    <p>ID: {user?.id}</p>
                    <p>
                        Nombre: {user?.name} {user?.lastname}
                    </p>
                    <p>Email: {user?.email}</p>
                </div>

                <div className="flex justify-end gap-5">
                    <button
                        className="font-semibold bg-green-800 p-2 rounded-xl text-slate-800 hover:cursor-pointer"
                        type="button"
                        onClick={button === "Confirmar" ? handleAssignRole : handleDeleteUser}
                        disabled={isPending}
                    >
                        {button}
                    </button>

                    <button
                        className="font-semibold bg-slate-900 p-2 rounded-xl text-slate-300 hover:cursor-pointer"
                        type="button"
                        onClick={handleCloseModal}
                        disabled={isPending}
                    >
                        Cerrar
                    </button>
                </div>
            </div>
        </div>
    );
}
export default ConfirmModal;
