import { Suspense } from "react";
import UserInfo from "@/components/UserInfo";
import { currentUser } from "@/lib/auth";

const ServerContent = async () => {

    const user = await currentUser();

    return <UserInfo label="Server Component" user={user} />

};

const ServerPage = () => {
    return (
        <Suspense fallback={<p className="text-center">Loading...</p>}>
            <ServerContent />
        </Suspense>
    )
};

export default ServerPage;