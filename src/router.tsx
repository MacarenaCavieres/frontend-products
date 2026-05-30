import { BrowserRouter, Route, Routes } from "react-router-dom";
import AppLayout from "@/layouts/AppLayout";
import HomeView from "@/views/HomeView";
import InventoryView from "@/views/products/InventoryView";
import ProductDetailView from "@/views/products/ProductDetailView";
import NotFoundView from "@/views/notFound/NotFoundView";
import AuthLayout from "@/layouts/AuthLayout";
import RegisterView from "@/views/auth/RegisterView";
import LoginView from "@/views/auth/LoginView";
import UsersAdminView from "@/views/users/UsersAdminView";

function Router() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/404" element={<NotFoundView />} />
                <Route element={<AppLayout />}>
                    <Route path="/" element={<HomeView />} />
                    <Route path="/products/:productId" element={<ProductDetailView />} />
                    <Route path="/inventory" element={<InventoryView />} />
                    <Route path="/users" element={<UsersAdminView />} />
                </Route>
                <Route element={<AuthLayout />}>
                    <Route path="/auth/register" element={<RegisterView />} />
                    <Route path="/auth/login" element={<LoginView />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default Router;
