import Link from "next/link";
import { MemojiAvatar } from "@/components/shared/memoji";

export default function NotFound() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-[#fbf8f3] px-6">
            <div className="text-center max-w-md mx-auto bg-white border border-[#e8e2dc] rounded-[30px] p-10 shadow-[0_18px_45px_rgba(59,50,114,0.05)]">
                <div className="w-24 h-24 mx-auto mb-5 rounded-full bg-[#e9e5ff] flex items-center justify-center overflow-hidden">
                    <MemojiAvatar variant="glasses" className="w-20 h-20" />
                </div>
                <div className="mb-4">
                    <span className="text-7xl font-display font-bold tracking-[-0.06em] text-[#4857f5]">
                        404
                    </span>
                </div>
                <h1 className="font-display text-2xl font-bold text-[#171622] mb-2">
                    Page not found
                </h1>
                <p className="text-[#706e7a] text-sm mb-8">
                    The page you&apos;re looking for doesn&apos;t exist or has been moved.
                </p>
                <Link href="/" className="btn-primary">
                    <span>Back to Home</span>
                    <span>↗</span>
                </Link>
            </div>
        </div>
    );
}
