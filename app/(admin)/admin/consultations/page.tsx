import { db } from "@/db";
import { consultationRequests } from "@/db/schema";
import { desc } from "drizzle-orm";
import { FadeIn, SectionReveal } from "@/components/shared/motion";
import { MessageSquare, ArrowRight } from "lucide-react";

export default async function ConsultationsPage() {
    let allRequests: any[] = [];
    let dbError = false;

    try {
        allRequests = await db
            .select()
            .from(consultationRequests)
            .orderBy(desc(consultationRequests.createdAt));
    } catch (error) {
        console.error("Admin Consultations DB Error:", error);
        dbError = true;
    }

    const getStatusTheme = (status: string) => {
        if (status === "new") return "text-[#175e48] bg-[#d9f3e8] border-[#bcebdc]";
        if (status === "contacted") return "text-[#4857f5] bg-[#eeebff] border-[#d6d4fa]";
        return "text-[#706e7a] border-[#e8e2dc] bg-[#f4f1ed]";
    };

    return (
        <div className="pb-10 max-w-5xl mx-auto">
            <FadeIn>
                <div className="mb-8">
                    <div className="eyebrow mb-2">Bookings</div>
                    <h1 className="font-display text-3xl font-bold tracking-tight text-[#171622] mb-2 flex items-center gap-3">
                        <span className="w-10 h-10 rounded-[14px] bg-[#ffedbd] text-[#8c6400] flex items-center justify-center">
                            <MessageSquare className="w-5 h-5" />
                        </span>
                        Consultation Requests
                    </h1>
                    <p className="text-[#706e7a] text-base sm:text-lg">
                        Review and manage inbound consultation bookings.
                    </p>
                </div>
                {dbError && (
                    <div className="mb-6 p-4 border border-rose-200 bg-rose-50 text-rose-700 rounded-xl text-sm">
                        Database Error: Could not fetch consultation requests.
                    </div>
                )}
            </FadeIn>

            <SectionReveal delay={0.1}>
                <div className="bg-white border border-[#e8e2dc] rounded-[24px] overflow-hidden">
                    <div className="divide-y divide-[#e8e2dc]">
                        {allRequests.length > 0 ? (
                            allRequests.map((req) => (
                                <div
                                    key={req.id}
                                    className="p-5 hover:bg-[#fbf8f3] transition-colors flex items-center justify-between gap-4"
                                >
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-3 mb-1">
                                            <h3 className="font-display text-sm font-bold text-[#171622]">
                                                {req.name}
                                            </h3>
                                            <span
                                                className={`px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider border ${getStatusTheme(
                                                    req.status
                                                )}`}
                                            >
                                                {req.status}
                                            </span>
                                        </div>
                                        <p className="text-xs text-[#706e7a]">
                                            {req.email} • Interest:{" "}
                                            {req.serviceInterest || "General"} •{" "}
                                            {new Date(req.createdAt).toLocaleDateString()}
                                        </p>
                                    </div>
                                    <span className="text-[#4857f5] flex items-center gap-1 text-sm font-bold">
                                        View <ArrowRight className="w-4 h-4" />
                                    </span>
                                </div>
                            ))
                        ) : (
                            <div className="p-12 text-center">
                                <p className="text-[#706e7a] text-sm">
                                    No consultation requests found.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </SectionReveal>
        </div>
    );
}
