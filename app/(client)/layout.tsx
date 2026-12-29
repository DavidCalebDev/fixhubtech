import { ClientSidebar } from "@/components/dashboard/client-sidebar";
import { UserButton } from "@clerk/nextjs";
import { MobileNav } from "@/components/shared/mobile-nav";

export default function ClientLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-[#fbf8f3] text-[#171622] flex flex-col md:flex-row">
            {/* Desktop Sidebar */}
            <div className="hidden md:block w-64 flex-shrink-0 border-r border-[#e8e2dc]">
                <div className="fixed top-0 left-0 bottom-0 w-64">
                    <ClientSidebar />
                </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Top Nav (Mobile & Breadcrumbs) */}
                <header className="h-16 flex items-center justify-between px-6 border-b border-[#e8e2dc] bg-[#fbf8f3]/90 backdrop-blur-md sticky top-0 z-30">
                    <div className="flex items-center gap-4">
                        <MobileNav>
                            <ClientSidebar />
                        </MobileNav>
                        <span className="font-display font-bold text-[#171622] tracking-tight hidden md:block">
                            Client Portal
                        </span>
                        <span className="font-display font-bold text-[#171622] tracking-tight md:hidden">
                            Portal
                        </span>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-3 bg-white border border-[#e8e2dc] rounded-full pl-3.5 pr-1.5 py-1">
                            <span className="text-xs font-semibold text-[#171622] hidden sm:block">
                                My Account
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
