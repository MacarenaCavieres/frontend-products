import { BrowserRouter, Route, Routes } from "react-router-dom";
import AppLayout from "@/layouts/AppLayout";
import HomeView from "@/views/HomeView";
import InventoryView from "@/views/InventoryView";

function Router() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<AppLayout />}>
                    <Route path="/" element={<HomeView />}></Route>
                    <Route path="/inventory" element={<InventoryView />}></Route>
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default Router;
