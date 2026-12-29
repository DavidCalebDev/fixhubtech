import { currentUser } from "@clerk/nextjs/server";
import { db } from "@/db";
import { users, clients } from "@/db/schema";
import { eq } from "drizzle-orm";
import { FadeIn, SectionReveal } from "@/components/shared/motion";
import { Settings, User, Building2, MapPin } from "lucide-react";
import { updateProfile } from "@/app/actions/settings";
import { SubmitButton } from "@/components/dashboard/submit-button";

export default async function ClientSettingsPage() {
    const user = await currentUser();
    if (!user) return null;

    let profile: any = null;
    let dbError = false;

    try {
        const dbUser = await db.select().from(users).where(eq(users.clerkId, user.id)).limit(1);
        if (dbUser.length > 0) {
            const clientProfile = await db
                .select()
                .from(clients)
                .where(eq(clients.userId, dbUser[0].id))
                .limit(1);
            if (clientProfile.length > 0) {
                profile = { ...dbUser[0], ...clientProfile[0] };
            } else {
                profile = dbUser[0];
            }
        }
    } catch (error) {
        console.error("Client Settings DB Error:", error);
        dbError = true;
    }

    return (
        <div className="pb-10 max-w-4xl">
            <FadeIn>
                <div className="mb-8">
                    <div className="eyebrow mb-2">Preferences</div>
                    <h1 className="font-display text-3xl font-bold tracking-tight text-[#171622] mb-2 flex items-center gap-3">
                        <span className="w-10 h-10 rounded-[14px] bg-[#eeebff] text-[#4857f5] flex items-center justify-center">
                            <Settings className="w-5 h-5" />
                        </span>
                        Account Settings
                    </h1>
                    <p className="text-[#706e7a] text-base sm:text-lg">
                        Update your company details and billing information.
                    </p>
                </div>
            </FadeIn>

            <SectionReveal delay={0.1}>
                {dbError && (
                    <div className="mb-6 p-4 border border-rose-200 bg-rose-50 text-rose-700 rounded-xl text-sm">
                        Database Error: Could not fetch your profile settings.
                    </div>
                )}

                <div className="space-y-6">
                    {/* Personal Info */}
                    <div className="bg-white rounded-[24px] p-6 sm:p-8 border border-[#e8e2dc]">
                        <h2 className="font-display text-lg font-bold tracking-tight text-[#171622] mb-6 flex items-center gap-2">
                            <User className="w-5 h-5 text-[#4857f5]" />
                            Personal Information
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div>
                                <label className="block text-[12px] font-bold text-[#706e7a] uppercase tracking-wider mb-1.5">
                                    First Name
                                </label>
                                <input
                                    type="text"
                                    defaultValue={profile?.firstName || ""}
                                    className="input-premium bg-[#fbf8f3]"
                                    readOnly
                                />
                            </div>
                            <div>
                                <label className="block text-[12px] font-bold text-[#706e7a] uppercase tracking-wider mb-1.5">
                                    Last Name
                                </label>
                                <input
                                    type="text"
                                    defaultValue={profile?.lastName || ""}
                                    className="input-premium bg-[#fbf8f3]"
                                    readOnly
                                />
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-[12px] font-bold text-[#706e7a] uppercase tracking-wider mb-1.5">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    defaultValue={profile?.email || ""}
                                    className="input-premium bg-[#fbf8f3]"
                                    readOnly
                                />
                                <p className="text-[11px] text-[#706e7a] mt-2">
                                    Email addresses must be updated via your Clerk account settings.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Company Info */}
                    <div className="bg-white rounded-[24px] p-6 sm:p-8 border border-[#e8e2dc]">
                        <h2 className="font-display text-lg font-bold tracking-tight text-[#171622] mb-6 flex items-center gap-2">
                            <Building2 className="w-5 h-5 text-[#4857f5]" />
                            Company Profile
                        </h2>
                        <form action={updateProfile} className="space-y-5">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-[12px] font-bold text-[#706e7a] uppercase tracking-wider mb-1.5">
                                        Company Name
                                    </label>
                                    <input
                                        type="text"
                                        name="companyName"
                                        defaultValue={profile?.companyName || ""}
                                        placeholder="e.g. Acme Corp"
                                        className="input-premium"
                                    />
                                </div>
                                <div>
                                    <label className="block text-[12px] font-bold text-[#706e7a] uppercase tracking-wider mb-1.5">
                                        Contact Phone
                                    </label>
                                    <input
                                        type="text"
                                        name="phone"
                                        defaultValue={profile?.phone || ""}
                                        placeholder="+234 900 000 0000"
                                        className="input-premium"
                                    />
                                </div>
                            </div>

                            <h3 className="text-[13px] font-bold tracking-tight text-[#171622] border-b border-[#e8e2dc] pb-2 pt-2 flex items-center gap-2">
                                <MapPin className="w-4 h-4 text-[#4857f5]" /> Billing Address
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-[12px] font-bold text-[#706e7a] uppercase tracking-wider mb-1.5">
                                        Country
                                    </label>
                                    <input
                                        type="text"
                                        name="country"
                                        defaultValue={profile?.country || ""}
                                        placeholder="Nigeria"
                                        className="input-premium"
                                    />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-[12px] font-bold text-[#706e7a] uppercase tracking-wider mb-1.5">
                                        Full Address
                                    </label>
                                    <textarea
                                        name="billingAddress"
                                        defaultValue={profile?.billingAddress || ""}
                                        placeholder="123 Business St, Suite 100..."
                                        rows={3}
                                        className="input-premium resize-y"
                                    ></textarea>
                                </div>
                            </div>

                            <div className="flex justify-end pt-2">
                                <SubmitButton label="Save Changes" />
                            </div>
                        </form>
                    </div>
                </div>
            </SectionReveal>
        </div>
    );
}
