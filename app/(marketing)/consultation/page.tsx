import { FadeIn } from "@/components/shared/motion";
import Link from "next/link";
import { Calendar } from "lucide-react";
import { MemojiAvatar } from "@/components/shared/memoji";

export const metadata = {
    title: "Book a Consultation",
    description: "Schedule a free strategy session with our team.",
};

export default function ConsultationPage() {
    return (
        <div className="pt-16 pb-24 bg-[#f0edff]/60">
            <div className="section-container max-w-4xl">
                <FadeIn>
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#d6d4fa] text-xs font-bold uppercase tracking-widest text-[#4857f5] mb-5">
                            <Calendar className="w-3.5 h-3.5" />
                            <span>Free Strategy Session</span>
                        </div>
                        <h1 className="display-heading font-bold text-[clamp(36px,5.2vw,64px)] text-[#171622] mb-5">
                            Let&apos;s discuss your{" "}
                            <span className="text-[#4857f5]">next big project.</span>
                        </h1>
                        <p className="text-[17px] text-[#706e7a] max-w-2xl mx-auto">
                            Book a 30-minute discovery call to explore how our team can help you
                            achieve your technical and business goals.
                        </p>
                    </div>

                    <div className="bg-white border border-[#e1dcf2] rounded-[28px] p-8 md:p-12 text-center shadow-[0_18px_45px_rgba(59,50,114,0.05)]">
                        <div className="w-20 h-20 mx-auto mb-5 rounded-full bg-[#e9e5ff] flex items-center justify-center overflow-hidden">
                            <MemojiAvatar variant="josh" className="w-16 h-16" />
                        </div>
                        <h2 className="font-display text-2xl font-bold text-[#171622] mb-3">
                            Schedule directly with our team
                        </h2>
                        <p className="text-[#706e7a] mb-8 max-w-lg mx-auto">
                            Share your preferred time via our contact form or start a project
                            brief and we&apos;ll send over an instant calendar invite.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link href="/contact" className="btn-primary">
                                <span>Go to Contact Form</span>
                                <span>↗</span>
                            </Link>
                            <Link href="/quote" className="btn-secondary">
                                Submit Project Brief
                            </Link>
                        </div>
                    </div>
                </FadeIn>
            </div>
        </div>
    );
}
