import AdminLayout from "@/components/admin/AdminLayout";

export const metadata = {
    title: "e-commerce. - Admin",
    description: "e-commerce. - Admin",
};

export default function RootAdminLayout({ children }) {

    return (
        <>
            <AdminLayout>
                {children}
            </AdminLayout>
        </>
    );
}
