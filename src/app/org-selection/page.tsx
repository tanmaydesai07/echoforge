import { OrganizationList } from "@clerk/nextjs";

export default function OrgSelectionPage() {
    return (
        <div className="flex min-h-screen w-screen items-center justify-center">
            <OrganizationList
                hidePersonal={true}
                afterCreateOrganizationUrl={"/"}
                afterSelectOrganizationUrl={"/"}
                appearance={{
                    elements: {
                        rootBox: "mx-auto",
                        card: "shadow-lg",
                    },
                }}
            />
        </div>
    )
}