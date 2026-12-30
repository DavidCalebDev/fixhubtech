import { FadeIn } from "@/components/shared/motion";

export const metadata = {
    title: "Privacy Policy",
};

export default function PrivacyPage() {
    return (
        <div className="pt-16 pb-24">
            <div className="section-container max-w-3xl">
                <FadeIn>
                    <div className="eyebrow mb-3">Legal</div>
                    <h1 className="display-heading text-4xl md:text-5xl font-bold text-[#171622] mb-4">
                        Privacy Policy
                    </h1>
                    <p className="text-sm text-[#706e7a] mb-10">
                        Last updated: {new Date().toLocaleDateString()}
                    </p>

                    <div className="bg-white border border-[#e8e2dc] rounded-[26px] p-8 sm:p-10 space-y-6 text-[#171622] leading-relaxed">
                        <p className="text-[#706e7a]">
                            At FixHubTech (operated by <strong className="text-[#171622]">FIXHUBTECH LIMITED</strong>, CAC Registration Number: 10096708, incorporated in the Federal Republic of Nigeria), we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit https://fixhubtech.com or use our services.
                        </p>

                        <div>
                            <h2 className="font-display text-xl font-bold mb-2">
                                1. Information We Collect
                            </h2>
                            <p className="text-[#706e7a] mb-3">
                                We may collect information about you in a variety of ways. The
                                information we may collect includes:
                            </p>
                            <ul className="list-disc pl-5 space-y-2 text-[#706e7a] text-sm">
                                <li>
                                    <strong className="text-[#171622]">Personal Data:</strong>{" "}
                                    Personally identifiable information, such as your name,
                                    business address, email address, and telephone number.
                                </li>
                                <li>
                                    <strong className="text-[#171622]">Derivative Data:</strong>{" "}
                                    Information our servers automatically collect when you access
                                    the site, such as your IP address, browser type, and operating
                                    system.
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h2 className="font-display text-xl font-bold mb-2">
                                2. Use of Your Information
                            </h2>
                            <p className="text-[#706e7a] mb-3">
                                Having accurate information about you permits us to provide you with
                                a smooth, efficient, and customized experience. Specifically, we
                                may use information collected about you via the site to:
                            </p>
                            <ul className="list-disc pl-5 space-y-2 text-[#706e7a] text-sm">
                                <li>Create and manage your client portal account.</li>
                                <li>Process project milestones, invoices, and transactions.</li>
                                <li>Communicate with you regarding your project or inquiry.</li>
                            </ul>
                        </div>

                        <div>
                            <h2 className="font-display text-xl font-bold mb-2">
                                3. Contact Us
                            </h2>
                            <p className="text-[#706e7a]">
                                If you have questions or comments about this Privacy Policy,
                                please contact us at{" "}
                                <a
                                    href="mailto:support@fixhubtech.com"
                                    className="text-[#4857f5] font-semibold underline"
                                >
                                    support@fixhubtech.com
                                </a>
                                .
                            </p>
                        </div>
                    </div>
                </FadeIn>
            </div>
        </div>
    );
}
