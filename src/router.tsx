import { BrowserRouter, Route, Routes } from "react-router-dom";
import AppLayout from "@/layouts/AppLayout";
import HomeView from "@/views/HomeView";
import InventoryView from "@/views/InventoryView";
import ProductDetailView from "./views/products/ProductDetailView";
import NotFoundView from "./views/notFound/NotFoundView";

function Router() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/404" element={<NotFoundView />} />
                <Route element={<AppLayout />}>
                    <Route path="/" element={<HomeView />} />
                    <Route path="/products/:productId" element={<ProductDetailView />} />
                    <Route path="/inventory" element={<InventoryView />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default Router;
