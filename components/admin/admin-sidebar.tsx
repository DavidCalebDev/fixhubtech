"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { UserButton, useUser } from "@clerk/nextjs";
import {
    LayoutDashboard,
    Target,
    Users,
    Calendar,
    FolderKanban,
    CreditCard,
    LifeBuoy,
    Wrench,
    Package,
    ImageIcon,
    Star,
    HelpCircle,
    FileText,
    UserCog,
    Settings,
    FileIcon,
} from "lucide-react";

const adminNavSections = [
    {
        title: "Overview",
        items: [{ label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard }],
    },
    {
        title: "Sales",
        items: [
            { label: "Leads", href: "/admin/leads", icon: Target },
            { label: "Clients", href: "/admin/clients", icon: Users },
            { label: "Consultations", href: "/admin/consultations", icon: Calendar },
        ],
    },
    {
        title: "Operations",
        items: [
            { label: "Projects", href: "/admin/projects", icon: FolderKanban },
            { label: "Files", href: "/admin/files", icon: FileIcon },
            { label: "Invoices", href: "/admin/invoices", icon: CreditCard },
            { label: "Tickets", href: "/admin/tickets", icon: LifeBuoy },
        ],
    },
    {
        title: "Content",
        items: [
            { label: "Services", href: "/admin/services", icon: Wrench },
            { label: "Packages", href: "/admin/packages", icon: Package },
            { label: "Portfolio", href: "/admin/portfolio", icon: ImageIcon },
            { label: "Testimonials", href: "/admin/testimonials", icon: Star },
            { label: "FAQs", href: "/admin/faqs", icon: HelpCircle },
            { label: "Pages", href: "/admin/pages", icon: FileText },
            { label: "Articles", href: "/admin/articles", icon: FileText },
            { label: "Products", href: "/admin/products", icon: Package },
            { label: "Content", href: "/admin/content", icon: FileText },
        ],
    },
    {
        title: "System",
        items: [
            { label: "Users", href: "/admin/users", icon: UserCog },
            { label: "Settings", href: "/admin/settings", icon: Settings },
        ],
    },
];

export function AdminSidebar() {
    const pathname = usePathname();
    const { isLoaded, isSignedIn, user } = useUser();

    return (
        <aside className="h-full w-full bg-white border-r border-[#e8e2dc] flex flex-col">
            {/* Logo Area */}
            <div className="h-16 flex items-center px-6 border-b border-[#e8e2dc]">
                <Link href="/admin/dashboard" className="flex items-center gap-2.5">
                    <span className="font-display font-bold text-[22px] tracking-[-0.07em] text-[#171622] leading-none">
                        FixHub<b className="text-[#4857f5]">.</b>
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-[0.12em] px-2 py-0.5 rounded-full bg-[#171622] text-[#ffdf69]">
                        Admin
                    </span>
                </Link>
            </div>

            {/* Main Navigation */}
            <nav className="flex-1 overflow-y-auto py-5 px-4 space-y-5">
                {adminNavSections.map((section) => (
                    <div key={section.title}>
                        <p className="text-[10px] uppercase tracking-[0.14em] text-[#706e7a] font-bold mb-2 px-3">
                            {section.title}
                        </p>
                        <div className="space-y-0.5">
                            {section.items.map((item) => {
                                const isActive =
                                    pathname === item.href ||
                                    (item.href !== "/admin/dashboard" &&
                                        pathname.startsWith(item.href));
                                const Icon = item.icon;

                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className={cn(
                                            "flex items-center gap-3 px-3 py-2 rounded-xl text-[13px] font-medium transition-all duration-200 group",
                                            isActive
                                                ? "bg-[#eeebff] text-[#4857f5] font-semibold"
                                                : "text-[#706e7a] hover:text-[#171622] hover:bg-[#fbf8f3]"
                                        )}
                                    >
                                        <Icon
                                            className={cn(
                                                "w-[16px] h-[16px] transition-colors",
                                                isActive
                                                    ? "text-[#4857f5]"
                                                    : "text-[#706e7a] group-hover:text-[#171622]"
                                            )}
                                        />
                                        {item.label}
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                ))}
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
                            <p className="text-[13px] font-bold text-[#171622] truncate tracking-tight">
                                {user.fullName || "Admin"}
                            </p>
                            <p className="text-[10px] truncate uppercase tracking-wider font-bold text-[#4857f5]">
                                Super Admin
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
