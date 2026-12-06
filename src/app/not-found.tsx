"use client";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

const NotFound = () => {

    const router = useRouter();

    return (
        <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-emerald-900 via-black to-emerald-900">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.08)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

            <div className="absolute -top-40 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-emerald-500/25 blur-3xl" />

            <div className="absolute -bottom-40 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-emerald-500/25 blur-3xl" />

            <div className="absolute inset-0 bg-[linear-gradient(to_right,black,transparent_30%,transparent_70%,black)]" />

            <div className="relative z-10 px-4 text-center">
                <span className="bg-gradient-to-b from-emerald-400 to-transparent bg-clip-text text-[10rem] leading-none font-extrabold text-transparent drop-shadow-md">
                    404
                </span>

                <h2 className="my-2 text-2xl font-bold text-gray-300">
                    Something&apos;s Missing
                </h2>

                <p className="text-white">
                    Sorry, the page you are looking for doesn&apos;t exist or has been moved.
                </p>

                <div className="mt-8 flex justify-center gap-2">
                    <Button onClick={() => router.back()} className="cursor-pointer" variant="secondary" size="lg">
                        Go Back
                    </Button>

                    <Button onClick={() => router.push("/")} className="cursor-pointer text-gray-300 hover:text-white" variant="ghost" size="lg">
                        Back to Home
                    </Button>
                </div>
            </div>
        </div>
    )
};

export default NotFound;