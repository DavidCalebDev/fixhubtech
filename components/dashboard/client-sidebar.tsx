"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { UserButton, useUser } from "@clerk/nextjs";
import {
    LayoutDashboard,
    FolderKanban,
    HardDrive,
    CreditCard,
    History,
    LifeBuoy,
    MessageSquare,
    Settings,
} from "lucide-react";

const clientNavItems = [
    { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
    { label: "Projects", href: "/dashboard/projects", icon: FolderKanban },
    { label: "Files", href: "/dashboard/files", icon: HardDrive },
    { label: "Invoices", href: "/dashboard/invoices", icon: CreditCard },
    { label: "Revisions", href: "/dashboard/revisions", icon: History },
    { label: "Tickets", href: "/dashboard/tickets", icon: LifeBuoy },
    { label: "Messages", href: "/dashboard/messages", icon: MessageSquare },
    { label: "Settings", href: "/dashboard/settings", icon: Settings },
];

export function ClientSidebar() {
    const pathname = usePathname();
    const { isLoaded, isSignedIn, user } = useUser();

    return (
        <aside className="h-full w-full bg-white border-r border-[#e8e2dc] flex flex-col">
            {/* Logo Area */}
            <div className="h-16 flex items-center px-6 border-b border-[#e8e2dc]">
                <Link href="/" className="flex items-center gap-2.5">
                    <span className="font-display font-bold text-[22px] tracking-[-0.07em] text-[#171622] leading-none">
                        FixHub<b className="text-[#4857f5]">.</b>
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-[0.12em] px-2 py-0.5 rounded-full bg-[#eeebff] text-[#4857f5]">
                        Portal
                    </span>
                </Link>
            </div>

            {/* Main Navigation */}
            <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
                <div className="px-3 mb-2 text-[11px] font-bold text-[#706e7a] tracking-[0.12em] uppercase">
                    Menu
                </div>
                {clientNavItems.map((item) => {
                    const isActive =
                        pathname === item.href ||
                        (item.href !== "/dashboard" && pathname.startsWith(item.href));
                    const Icon = item.icon;

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group",
                                isActive
                                    ? "bg-[#eeebff] text-[#4857f5] font-semibold"
                                    : "text-[#706e7a] hover:text-[#171622] hover:bg-[#fbf8f3]"
                            )}
                        >
                            <Icon
                                className={cn(
                                    "w-[18px] h-[18px] transition-colors",
                                    isActive
                                        ? "text-[#4857f5]"
                                        : "text-[#706e7a] group-hover:text-[#171622]"
                                )}
                            />
                            {item.label}
                        </Link>
                    );
                })}
            </nav>

            {/* Bottom User Area */}
            <div className="p-4 border-t border-[#e8e2dc] bg-[#fbf8f3]/70">
                {isLoaded && isSignedIn ? (
                    <div className="flex items-center gap-3 px-2 py-1">
                        <UserButton
                            afterSignOutUrl="/"
                            appearance={{
                                elements: {
                                    avatarBox: "w-8 h-8 border border-[#e8e2dc]",
                                },
                            }}
                        />
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-[#171622] truncate tracking-tight">
                                {user.fullName || "Client"}
                            </p>
                            <p className="text-[11px] text-[#706e7a] truncate">
                                {user.primaryEmailAddress?.emailAddress}
                            </p>
                        </div>
                    </div>
                ) : (
                    <div className="flex items-center gap-3 px-2 py-1 opacity-60">
                        <div className="w-8 h-8 rounded-full bg-[#e8e2dc] animate-pulse" />
                        <div className="flex-1 space-y-2">
                            <div className="h-3 w-16 bg-[#e8e2dc] rounded" />
                            <div className="h-2 w-24 bg-[#e8e2dc] rounded" />
                        </div>
                    </div>
                )}
            </div>
        </aside>
    );
}
