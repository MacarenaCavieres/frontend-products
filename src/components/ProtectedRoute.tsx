import { useAuth } from "@/hooks/useAuth";
import type { RoleList } from "@/schemas/authSchema";
import { Navigate, Outlet } from "react-router-dom";

interface Props {
    allowedRoutes: RoleList[];
}

function ProtectedRoute({ allowedRoutes }: Props) {
    const { user, loading, roles } = useAuth();

    if (loading) return "Cargando...";

    if (!user) return <Navigate to="/auth/login" replace />;

    const hasPermission = roles.some((role) => allowedRoutes.includes(role));

    if (!hasPermission) return <Navigate to="/" replace />;

    return <Outlet />;
}
export default ProtectedRoute;
