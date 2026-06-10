import TableUsers from "@/components/users/TableUsers";

function UsersAdminView() {
    return (
        <div className="mt-20">
            <h4 className="text-center text-5xl font-semibold mb-20">
                Usuarios
            </h4>
            <TableUsers />
        </div>
    );
}
export default UsersAdminView;
