import { Outlet } from "react-router-dom";
import Header from "@/components/Header";
import { ToastContainer } from "react-toastify";
import { useEffect, useReducer } from "react";
import { cartReducer, initialState } from "../reducers/cart-reducer";

function AppLayout() {
    const [state, dispatch] = useReducer(cartReducer, initialState);

    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(state.cart));
    }, [state.cart]);
    return (
        <>
            <Header cart={state.cart} dispatch={dispatch} />
            <main className="max-w-7xl mx-auto">
                <Outlet />
            </main>
            <ToastContainer pauseOnHover={false} pauseOnFocusLoss={false} />
        </>
    );
}

export default AppLayout;
