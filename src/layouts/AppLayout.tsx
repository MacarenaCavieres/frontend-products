import { Outlet } from "react-router-dom";
import Header from "@/components/Header";
import { ToastContainer } from "react-toastify";
import { useEffect } from "react";
import { useCart } from "@/hooks/useCart";

function AppLayout() {
    const { state } = useCart();

    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(state.cart));
    }, [state.cart]);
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
