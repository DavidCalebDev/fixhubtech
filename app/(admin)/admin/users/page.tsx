import { requireAdmin } from "@/lib/require-admin";
import { db } from "@/db";
import { users, profiles } from "@/db/schema";
import { updateUserRole, deleteUser, toggleUserStatus } from "./actions";
import { desc, eq, ilike, or } from "drizzle-orm";
import { FadeIn, SectionReveal } from "@/components/shared/motion";
import {
    Users as UsersIcon,
    Shield,
    ShieldAlert,
    Trash2,
    Ban,
    CheckCircle2,
    Search,
    Building2,
    Phone,
} from "lucide-react";

export default async function UsersPage({ searchParams }: { searchParams: { q?: string } }) {
    const query = searchParams.q || "";
    let usersData: any[] = [];
    let dbError = false;

    try {
        const conditions = query
            ? or(
                  ilike(users.firstName, `%${query}%`),
                  ilike(users.lastName, `%${query}%`),
                  ilike(users.email, `%${query}%`)
              )
            : undefined;

        usersData = await db
            .select({
                user: users,
                profile: profiles,
            })
            .from(users)
            .leftJoin(profiles, eq(users.id, profiles.userId))
            .where(conditions)
            .orderBy(desc(users.createdAt));
    } catch (error) {
        console.error("Admin Users DB Error:", error);
        dbError = true;
    }

    const totalUsers = usersData.length;
    const adminCount = usersData.filter(
        (u) => u.user.role === "admin" || u.user.role === "super_admin"
    ).length;
    const suspendedCount = usersData.filter((u) => !u.user.isActive).length;

    return (
        <div className="pb-10 max-w-6xl mx-auto">
            <FadeIn>
                <div className="mb-8">
                    <div className="eyebrow mb-2">System</div>
                    <h1 className="font-display text-3xl font-bold tracking-tight text-[#171622] mb-2 flex items-center gap-3">
                        <span className="w-10 h-10 rounded-[14px] bg-[#eeebff] text-[#4857f5] flex items-center justify-center">
                            <UsersIcon className="w-5 h-5" />
                        </span>
                        User Management
                    </h1>
                    <p className="text-[#706e7a] text-base sm:text-lg mb-6">
                        Manage all platform users, staff accounts, and their permissions.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                        <div className="p-5 rounded-[22px] border border-[#e8e2dc] bg-white flex items-center justify-between">
                            <div>
                                <p className="text-xs text-[#706e7a] uppercase tracking-wider font-bold mb-1">
                                    Total Users
                                </p>
                                <p className="font-display text-2xl font-bold text-[#171622]">
                                    {totalUsers}
                                </p>
                            </div>
                            <div className="w-10 h-10 rounded-xl bg-[#eeebff] flex items-center justify-center text-[#4857f5]">
                                <UsersIcon className="w-5 h-5" />
                            </div>
                        </div>
                        <div className="p-5 rounded-[22px] border border-[#e8e2dc] bg-white flex items-center justify-between">
                            <div>
                                <p className="text-xs text-[#706e7a] uppercase tracking-wider font-bold mb-1">
                                    Admins
                                </p>
                                <p className="font-display text-2xl font-bold text-[#171622]">
                                    {adminCount}
                                </p>
                            </div>
                            <div className="w-10 h-10 rounded-xl bg-[#d9f3e8] flex items-center justify-center text-[#175e48]">
                                <Shield className="w-5 h-5" />
                            </div>
                        </div>
                        <div className="p-5 rounded-[22px] border border-[#e8e2dc] bg-white flex items-center justify-between">
                            <div>
                                <p className="text-xs text-[#706e7a] uppercase tracking-wider font-bold mb-1">
                                    Suspended
                                </p>
                                <p className="font-display text-2xl font-bold text-[#171622]">
                                    {suspendedCount}
                                </p>
                            </div>
                            <div className="w-10 h-10 rounded-xl bg-[#ffe4ec] flex items-center justify-center text-[#9f1d3a]">
                                <Ban className="w-5 h-5" />
                            </div>
                        </div>
                    </div>

                    <form className="relative max-w-md">
                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#706e7a]" />
                        <input
                            type="text"
                            name="q"
                            defaultValue={query}
                            placeholder="Search by name or email..."
                            className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#e5e1eb] rounded-full text-sm focus:outline-none focus:border-[#4857f5] text-[#171622] placeholder:text-[#93909c]"
                        />
                    </form>
                </div>
                {dbError && (
                    <div className="mb-6 p-4 border border-rose-200 bg-rose-50 text-rose-700 rounded-xl text-sm">
                        Database Error: Could not fetch users.
                    </div>
                )}
            </FadeIn>

            <SectionReveal delay={0.1}>
                <div className="bg-white border border-[#e8e2dc] rounded-[24px] overflow-hidden">
                    <div className="divide-y divide-[#e8e2dc]">
                        {usersData.length > 0 ? (
                            usersData.map(({ user, profile }) => (
                                <div
                                    key={user.id}
                                    className={`p-5 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                                        !user.isActive
                                            ? "bg-[#ffe4ec]/30 hover:bg-[#ffe4ec]/50"
                                            : "hover:bg-[#fbf8f3]"
                                    }`}
                                >
                                    <div className="flex items-start gap-4 min-w-0">
                                        <div className="w-10 h-10 rounded-full bg-[#eeebff] border border-[#d6d4fa] flex items-center justify-center shrink-0 overflow-hidden relative">
                                            {user.avatar ? (
                                                // eslint-disable-next-line @next/next/no-img-element
                                                <img
                                                    src={user.avatar}
                                                    alt={user.firstName || "User"}
                                                    className="w-full h-full object-cover"
                                                />
                                            ) : (
                                                <span className="text-sm font-bold text-[#4857f5]">
                                                    {user.firstName?.[0] || ""}
                                                    {user.lastName?.[0] || ""}
                                                </span>
                                            )}
                                        </div>
                                        <div className="min-w-0">
                                            <div className="flex items-center gap-2.5 mb-1 flex-wrap">
                                                <h3 className="font-display text-sm font-bold text-[#171622] truncate">
                                                    {user.firstName} {user.lastName}
                                                </h3>
                                                <span
                                                    className={`px-2 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider border ${
                                                        user.role === "admin" || user.role === "super_admin"
                                                            ? "text-[#4857f5] border-[#d6d4fa] bg-[#eeebff]"
                                                            : "text-[#175e48] border-[#bcebdc] bg-[#d9f3e8]"
                                                    }`}
                                                >
                                                    {user.role}
                                                </span>
                                                {!user.isActive && (
                                                    <span className="px-2 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider border text-[#9f1d3a] border-[#ffc8d8] bg-[#ffe4ec]">
                                                        Suspended
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-xs text-[#706e7a] truncate mb-1.5">
                                                {user.email} • Joined{" "}
                                                {new Date(user.createdAt).toLocaleDateString()}
                                            </p>

                                            {profile && (
                                                <div className="flex items-center gap-4 text-[11px] text-[#706e7a]">
                                                    {profile.company && (
                                                        <div className="flex items-center gap-1.5">
                                                            <Building2 className="w-3 h-3" />
                                                            <span className="truncate max-w-[120px]">
                                                                {profile.company}
                                                            </span>
                                                        </div>
                                                    )}
                                                    {profile.phone && (
                                                        <div className="flex items-center gap-1.5">
                                                            <Phone className="w-3 h-3" />
                                                            <span>{profile.phone}</span>
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-1.5 sm:ml-auto shrink-0 bg-[#fbf8f3] p-1.5 rounded-full border border-[#e8e2dc]">
                                        <form
                                            action={async () => {
                                                "use server";
                                                await requireAdmin();
                                                await updateUserRole(
                                                    user.id,
                                                    user.role === "admin" ? "client" : "admin"
                                                );
                                            }}
                                        >
                                            <button
                                                type="submit"
                                                className="p-2 text-[#706e7a] hover:text-[#4857f5] hover:bg-[#eeebff] rounded-full transition-colors"
                                                title={user.role === "admin" ? "Revoke Admin" : "Make Admin"}
                                            >
                                                {user.role === "admin" ? (
                                                    <ShieldAlert className="w-4 h-4" />
                                                ) : (
                                                    <Shield className="w-4 h-4" />
                                                )}
                                            </button>
                                        </form>
                                        <form
                                            action={async () => {
                                                "use server";
                                                await requireAdmin();
                                                await toggleUserStatus(user.id, !user.isActive);
                                            }}
                                        >
                                            <button
                                                type="submit"
                                                className={`p-2 text-[#706e7a] rounded-full transition-colors ${
                                                    user.isActive
                                                        ? "hover:text-[#8c6400] hover:bg-[#ffedbd]"
                                                        : "hover:text-[#175e48] hover:bg-[#d9f3e8]"
                                                }`}
                                                title={user.isActive ? "Suspend User" : "Activate User"}
                                            >
                                                {user.isActive ? (
                                                    <Ban className="w-4 h-4" />
                                                ) : (
                                                    <CheckCircle2 className="w-4 h-4" />
                                                )}
                                            </button>
                                        </form>
                                        <div className="w-px h-5 bg-[#e8e2dc] mx-0.5"></div>
                                        <form
                                            action={async () => {
                                                "use server";
                                                await requireAdmin();
                                                await deleteUser(user.id);
                                            }}
                                        >
                                            <button
                                                type="submit"
                                                className="p-2 text-[#706e7a] hover:text-[#9f1d3a] hover:bg-[#ffe4ec] rounded-full transition-colors"
                                                title="Delete User"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </form>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="p-16 text-center flex flex-col items-center">
                                <div className="w-12 h-12 rounded-full bg-[#eeebff] flex items-center justify-center mb-4">
                                    <UsersIcon className="w-6 h-6 text-[#4857f5]" />
                                </div>
                                <p className="text-[#171622] font-bold">No users found</p>
                                <p className="text-[#706e7a] text-sm mt-1">
                                    Try adjusting your search query.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </SectionReveal>
        </div>
    );
}
