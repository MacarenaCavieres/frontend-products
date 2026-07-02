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
import ProtectedRoute from "@/components/ProtectedRoute";
import { RoleList } from "@/schemas/authSchema";
import ForgotPasswordView from "@/views/auth/ForgotPasswordView";
import ResetPasswordView from "@/views/auth/ResetPasswordView";
import CartView from "@/views/products/CartView";
import DeliveryView from "@/views/products/DeliveryView";
import PaymentView from "@/views/products/PaymentView";
import PaymentSummaryView from "@/views/payments/PaymentSummaryView";
import PurchasesView from "@/views/payments/PurchasesView";

function Router() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/404" element={<NotFoundView />} />
                <Route element={<AppLayout />}>
                    <Route path="/" element={<HomeView />} />
                    <Route path="/products/:productId" element={<ProductDetailView />} />
                    <Route path="/products/cart" element={<CartView />} />
                    <Route path="/products/delivery" element={<DeliveryView />} />
                    <Route path="/products/payment" element={<PaymentView />} />

                    <Route path="/payment-summary" element={<PaymentSummaryView />} />
                    <Route path="/my-purchases" element={<PurchasesView />} />

                    <Route element={<ProtectedRoute allowedRoutes={[RoleList.ROLE_SUPERVISOR, RoleList.ROLE_ADMIN]} />}>
                        <Route path="/inventory" element={<InventoryView />} />
                    </Route>

                    <Route element={<ProtectedRoute allowedRoutes={[RoleList.ROLE_ADMIN]} />}>
                        <Route path="/users" element={<UsersAdminView />} />
                    </Route>
                </Route>
                <Route element={<AuthLayout />}>
                    <Route path="/auth/register" element={<RegisterView />} />
                    <Route path="/auth/login" element={<LoginView />} />
                    <Route path="/auth/forgot-password" element={<ForgotPasswordView />} />
                    <Route path="/auth/reset-password" element={<ResetPasswordView />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default Router;
