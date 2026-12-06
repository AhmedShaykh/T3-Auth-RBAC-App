"use client";
import { Suspense } from "react";
import { useCurrentUser } from "@/hooks/use-current-user";
import UserInfo from "@/components/UserInfo";

const ClientContent = () => {

    const user = useCurrentUser();

    return <UserInfo label="Client Component" user={user} />

};

const ClientPage = () => {
    return (
        <Suspense fallback={<p className="text-center">Loading...</p>}>
            <ClientContent />
        </Suspense>
    )
};

export default ClientPage;