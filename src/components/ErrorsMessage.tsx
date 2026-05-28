import type { ReactNode } from "react";

type Props = {
    children: ReactNode;
};
function ErrorsMessage({ children }: Props) {
    return (
        <div className="text-center my-4 bg-red-100 text-red-600 font-bold p-3 uppercase text-sm">
            {children}
        </div>
    );
}
export default ErrorsMessage;
