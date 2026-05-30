function Spinner() {
    return (
        <div className="mx-auto w-17.5 text-center flex justify-center gap-1 p-2">
            <div className="w-4.5 h-4.5 bg-[#cfb6b6] rounded-full animate-bounce [animation-delay:-0.32s]"></div>
            <div className="w-4.5 h-4.5 bg-[#cfb6b6] rounded-full animate-bounce [animation-delay:-0.16s]"></div>
            <div className="w-4.5 h-4.5 bg-[#cfb6b6] rounded-full animate-bounce"></div>
        </div>
    );
}
export default Spinner;
