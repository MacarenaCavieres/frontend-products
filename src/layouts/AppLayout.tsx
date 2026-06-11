import { Outlet } from "react-router-dom";
import Header from "@/components/Header";
import { ToastContainer } from "react-toastify";

function AppLayout() {
    return (
        <>
            <Header />
            <main className="max-w-7xl mx-auto">
                <Outlet />
            </main>
            <ToastContainer pauseOnHover={false} pauseOnFocusLoss={false} />
        </>
    );
}

export default AppLayout;
