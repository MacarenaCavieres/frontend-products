import Header from "@/components/Header";
import { Outlet } from "react-router-dom";
import { ToastContainer } from "react-toastify";

function AuthLayout() {
    return (
        <>
            <Header />
            <div className="min-h-screen">
                <div className="py-10 lg:py-20 mx-auto w-112.5">
                    <div className="mt-10">
                        <Outlet />
                    </div>
                </div>
            </div>
            <ToastContainer pauseOnHover={false} pauseOnFocusLoss={false} />
        </>
    );
}
export default AuthLayout;
