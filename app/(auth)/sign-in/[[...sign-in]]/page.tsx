import { SignIn } from "@clerk/nextjs";
import type { Metadata } from "next";
import Link from "next/link";
import { MemojiAvatar } from "@/components/shared/memoji";

export const metadata: Metadata = {
    title: "Sign In",
    description: "Sign in to your FixHub Technology client portal.",
};

export default function SignInPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-[#fbf8f3] relative overflow-hidden py-16 px-4">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(72,87,245,0.08),transparent_55%)] pointer-events-none" />

            <div className="relative z-10 w-full max-w-md mx-auto">
                <div className="text-center mb-7">
                    <Link
                        href="/"
                        className="inline-block font-display font-bold text-[28px] tracking-[-0.07em] text-[#171622] mb-5"
                    >
                        FixHub<b className="text-[#4857f5]">.</b>
                    </Link>
                    <div className="w-20 h-20 rounded-full bg-[#e9e5ff] border border-[#d6d4fa] flex items-center justify-center mx-auto mb-4 overflow-hidden">
                        <MemojiAvatar variant="josh" className="w-16 h-16" />
                    </div>
                    <h1 className="font-display text-3xl font-bold text-[#171622] tracking-tight mb-1.5">
                        Welcome Back
                    </h1>
                    <p className="text-sm text-[#706e7a]">
                        Sign in to access your FixHub dashboard.
                    </p>
                </div>

                <div className="flex justify-center">
                    <SignIn
                        routing="path"
                        path="/sign-in"
                        appearance={{
                            elements: {
                                card: "bg-white border border-[#e8e2dc] shadow-[0_18px_45px_rgba(59,50,114,0.06)] rounded-[24px]",
                                headerTitle: "text-[#171622] font-display",
                                headerSubtitle: "text-[#706e7a]",
                                formButtonPrimary:
                                    "bg-[#4857f5] hover:bg-[#3b4ae8] text-sm font-bold rounded-full normal-case",
                                formFieldInput:
                                    "bg-[#fbf8f3] border-[#e5e1eb] text-[#171622] rounded-xl",
                                formFieldLabel: "text-[#171622] font-semibold",
                                footerActionLink: "text-[#4857f5] hover:text-[#3b4ae8] font-semibold",
                                socialButtonsBlockButton:
                                    "border-[#e8e2dc] hover:bg-[#fbf8f3] text-[#171622] rounded-xl",
                                dividerLine: "bg-[#e8e2dc]",
                                dividerText: "text-[#706e7a]",
                            },
                        }}
                    />
                </div>
            </div>
        </div>
    );
}
