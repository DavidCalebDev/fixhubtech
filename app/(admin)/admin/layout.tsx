import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { UserButton } from "@clerk/nextjs";
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { MobileNav } from "@/components/shared/mobile-nav";

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const user = await currentUser();
    if (!user) {
        redirect("/sign-in");
    }

    const [dbUser] = await db.select().from(users).where(eq(users.clerkId, user.id));
    if (!dbUser || (dbUser.role !== "admin" && dbUser.role !== "super_admin")) {
        redirect("/dashboard");
    }

    return (
        <div className="min-h-screen bg-[#fbf8f3] text-[#171622] flex flex-col md:flex-row">
            {/* Desktop Sidebar */}
            <div className="hidden md:block w-64 flex-shrink-0 border-r border-[#e8e2dc]">
                <div className="fixed top-0 left-0 bottom-0 w-64">
                    <AdminSidebar />
                </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col min-w-0">
                <header className="h-16 flex items-center justify-between px-6 border-b border-[#e8e2dc] bg-[#fbf8f3]/90 backdrop-blur-md sticky top-0 z-30">
                    <div className="flex items-center gap-4">
                        <MobileNav>
                            <AdminSidebar />
                        </MobileNav>
                        <span className="font-display font-bold text-[#171622] tracking-tight hidden md:block">
                            FixHub Command Center
                        </span>
                        <span className="font-display font-bold text-[#171622] tracking-tight md:hidden">
                            Admin
                        </span>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-3 bg-white border border-[#e8e2dc] rounded-full pl-3.5 pr-1.5 py-1">
                            <span className="text-xs font-semibold text-[#171622] hidden sm:block">
                                Admin Account
                            </span>
                            <UserButton
                                afterSignOutUrl="/"
                                appearance={{
                                    elements: {
                                        avatarBox: "w-7 h-7 border border-[#e8e2dc]",
                                    },
                                }}
                            />
                        </div>
                    </div>
                </header>

                <main className="flex-1 bg-[#fbf8f3]">
                    <div className="p-6 md:p-10 max-w-7xl mx-auto">{children}</div>
                </main>
            </div>
        </div>
    );
}
