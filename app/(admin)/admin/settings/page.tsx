import { requireAdmin } from "@/lib/require-admin";
import { db } from "@/db";
import { siteSettings } from "@/db/schema";
import { FadeIn, SectionReveal } from "@/components/shared/motion";
import {
    Settings as SettingsIcon,
    CheckCircle2,
    Globe,
    Mail,
    Image as ImageIcon,
} from "lucide-react";
import { updateSettings } from "./actions";
import { ImageUpload } from "@/components/admin/image-upload";

export default async function SettingsPage() {
    let settingsMap: Record<string, string> = {};
    try {
        const settings = await db.select().from(siteSettings);
        settings.forEach((s) => {
            settingsMap[s.key] = s.value;
        });
    } catch (error) {
        console.error("Failed to fetch settings:", error);
    }

    async function handleSubmit(formData: FormData) {
        "use server";
        await requireAdmin();
        await updateSettings(formData);
    }

    return (
        <div className="pb-10 max-w-3xl mx-auto">
            <FadeIn>
                <div className="mb-8">
                    <div className="eyebrow mb-2">System</div>
                    <h1 className="font-display text-3xl font-bold tracking-tight text-[#171622] mb-2 flex items-center gap-3">
                        <span className="w-10 h-10 rounded-[14px] bg-[#eeebff] text-[#4857f5] flex items-center justify-center">
                            <SettingsIcon className="w-5 h-5" />
                        </span>
                        Platform Settings
                    </h1>
                    <p className="text-[#706e7a] text-base sm:text-lg">
                        Manage global platform information and social integrations.
                    </p>
                </div>
            </FadeIn>

            <SectionReveal delay={0.1}>
                <div className="bg-white border border-[#e8e2dc] rounded-[26px] p-6 sm:p-8 mb-6">
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[#e8e2dc]">
                        <div className="w-9 h-9 rounded-xl bg-[#eeebff] flex items-center justify-center">
                            <Globe className="w-4 h-4 text-[#4857f5]" />
                        </div>
                        <h2 className="text-lg font-bold text-[#171622] font-display tracking-tight">
                            Global Contact &amp; Socials
                        </h2>
                    </div>

                    <form action={handleSubmit} className="space-y-5">
                        <div className="space-y-2 mb-6">
                            <label className="text-[13px] font-bold text-[#171622] flex items-center gap-2">
                                <ImageIcon className="w-4 h-4 text-[#4857f5]" />
                                Brand Logo
                            </label>
                            <p className="text-xs text-[#706e7a] mb-3">
                                Upload your official brand logo. This displays alongside FixHub. in
                                the navbar and footer.
                            </p>
                            <ImageUpload defaultValue={settingsMap["brand_logo"] || ""} />
                        </div>

                        <div className="space-y-1.5">
                            <label
                                htmlFor="email"
                                className="text-[13px] font-bold text-[#171622] flex items-center gap-2"
                            >
                                <Mail className="w-4 h-4 text-[#4857f5]" />
                                Official Contact Email
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                defaultValue={settingsMap["contact_email"] || "hello@fixhubtech.com"}
                                required
                                className="input-premium"
                            />
                        </div>

                        <div className="space-y-1.5">
                            <label htmlFor="whatsapp" className="text-[13px] font-bold text-[#171622]">
                                WhatsApp / Phone Number
                            </label>
                            <input
                                type="text"
                                id="whatsapp"
                                name="whatsapp"
                                defaultValue={settingsMap["contact_whatsapp"] || "+234 906 099 0946"}
                                className="input-premium"
                            />
                        </div>

                        <div className="space-y-1.5">
                            <label htmlFor="hours" className="text-[13px] font-bold text-[#171622]">
                                Business Hours
                            </label>
                            <input
                                type="text"
                                id="hours"
                                name="hours"
                                defaultValue={settingsMap["business_hours"] || "Mon – Fri, 9am – 6pm"}
                                className="input-premium"
                            />
                        </div>

                        <div className="space-y-1.5">
                            <label htmlFor="twitter" className="text-[13px] font-bold text-[#171622]">
                                Twitter / X Profile URL
                            </label>
                            <input
                                type="url"
                                id="twitter"
                                name="twitter"
                                defaultValue={settingsMap["social_twitter"] || "https://twitter.com/fixhubtech"}
                                className="input-premium"
                            />
                        </div>

                        <div className="space-y-1.5">
                            <label htmlFor="linkedin" className="text-[13px] font-bold text-[#171622]">
                                LinkedIn Company URL
                            </label>
                            <input
                                type="url"
                                id="linkedin"
                                name="linkedin"
                                defaultValue={
                                    settingsMap["social_linkedin"] || "https://linkedin.com/company/fixhubtech"
                                }
                                className="input-premium"
                            />
                        </div>

                        <div className="space-y-1.5">
                            <label htmlFor="instagram" className="text-[13px] font-bold text-[#171622]">
                                Instagram Profile URL
                            </label>
                            <input
                                type="url"
                                id="instagram"
                                name="instagram"
                                defaultValue={
                                    settingsMap["social_instagram"] || "https://instagram.com/fixhubtech"
                                }
                                className="input-premium"
                            />
                        </div>

                        <div className="pt-4 border-t border-[#e8e2dc] flex justify-end">
                            <button
                                type="submit"
                                className="btn-primary !py-2.5 !px-6 !text-sm !shadow-none"
                            >
                                <CheckCircle2 className="w-4 h-4" />
                                <span>Save Global Settings</span>
                            </button>
                        </div>
                    </form>
                </div>
            </SectionReveal>
        </div>
    );
}
