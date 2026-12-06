import Navbar from "@/components/Navbar";

interface ProtectedLayoutProps {
    children: React.ReactNode;
};

const ProtectedLayout = ({ children }: ProtectedLayoutProps) => {
    return (
        <div className="relative flex-1 w-full flex flex-col gap-y-10 items-center justify-center overflow-hidden bg-gradient-to-b from-emerald-900 via-black to-emerald-900">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.08)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

            <div className="absolute -top-40 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-emerald-500/25 blur-3xl" />

            <div className="absolute -bottom-40 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-emerald-500/25 blur-3xl" />

            <div className="absolute inset-0 bg-[linear-gradient(to_right,black,transparent_30%,transparent_70%,black)]" />

            <div className="relative z-10 flex flex-col gap-y-10 items-center justify-center">
                <Navbar />

                {children}
            </div>
        </div>
    )
};

export default ProtectedLayout;