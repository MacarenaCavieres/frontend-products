import type { ReactNode } from "react";

type Props = {
    children: ReactNode;
};
function ErrorsMessage({ children }: Props) {
    return <div className="text-center my-4 text-red-700 font-bold uppercase text-sm">{children}</div>;
}
export default ErrorsMessage;
