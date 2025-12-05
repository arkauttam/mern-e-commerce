import StoreLayout from "@/components/store/StoreLayout";

export const metadata = {
    title: "e-commerce. - Store Dashboard",
    description: "e-commerce. - Store Dashboard",
};

export default function RootAdminLayout({ children }) {

    return (
        <>
            <StoreLayout>
                {children}
            </StoreLayout>
        </>
    );
}
