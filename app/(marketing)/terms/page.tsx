import { FadeIn } from "@/components/shared/motion";

export const metadata = {
    title: "Terms of Service",
};

export default function TermsPage() {
    return (
        <div className="pt-16 pb-24">
            <div className="section-container max-w-3xl">
                <FadeIn>
                    <div className="eyebrow mb-3">Legal</div>
                    <h1 className="display-heading text-4xl md:text-5xl font-bold text-[#171622] mb-4">
                        Terms of Service
                    </h1>
                    <p className="text-sm text-[#706e7a] mb-10">
                        Last updated: {new Date().toLocaleDateString()}
                    </p>

                    <div className="bg-white border border-[#e8e2dc] rounded-[26px] p-8 sm:p-10 space-y-6 text-[#171622] leading-relaxed">
                        <p className="text-[#706e7a]">
                            Welcome to FixHubTech! By accessing or using https://fixhubtech.com and services provided by <strong className="text-[#171622]">FIXHUBTECH LIMITED</strong> (CAC Registration Number: 10096708, incorporated in the Federal Republic of Nigeria), you agree to be bound by these Terms of Service.
                        </p>

                        <div>
                            <h2 className="font-display text-xl font-bold mb-2">
                                1. Acceptance of Terms
                            </h2>
                            <p className="text-[#706e7a] text-sm">
                                By accessing this website, you are agreeing to be bound by these
                                website Terms and Conditions of Use, all applicable laws and
                                regulations, and agree that you are responsible for compliance
                                with any applicable local laws.
                            </p>
                        </div>

                        <div>
                            <h2 className="font-display text-xl font-bold mb-2">
                                2. Use License
                            </h2>
                            <p className="text-[#706e7a] text-sm">
                                Permission is granted to temporarily download one copy of the
                                materials on FixHub&apos;s website for personal, non-commercial
                                transitory viewing only. This is the grant of a license, not a
                                transfer of title.
                            </p>
                        </div>

                        <div>
                            <h2 className="font-display text-xl font-bold mb-2">
                                3. Disclaimer
                            </h2>
                            <p className="text-[#706e7a] text-sm">
                                The materials on FixHub&apos;s website are provided &ldquo;as
                                is&rdquo;. FixHub makes no warranties, expressed or implied, and
                                hereby disclaims and negates all other warranties, including
                                without limitation, implied warranties or conditions of
                                merchantability, fitness for a particular purpose, or
                                non-infringement of intellectual property or other violation of
                                rights.
                            </p>
                        </div>

                        <div>
                            <h2 className="font-display text-xl font-bold mb-2">
                                4. Limitations
                            </h2>
                            <p className="text-[#706e7a] text-sm">
                                In no event shall FixHub or its suppliers be liable for any
                                damages (including, without limitation, damages for loss of data
                                or profit, or due to business interruption) arising out of the use
                                or inability to use the materials on FixHub&apos;s website.
                            </p>
                        </div>
                    </div>
                </FadeIn>
            </div>
        </div>
    );
}
