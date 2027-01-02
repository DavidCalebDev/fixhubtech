import Link from "next/link";
import { asc, ne } from "drizzle-orm";
import { db } from "@/db";
import { sitePages } from "@/db/schema";
import { createPage, deletePage, editHome } from "./actions";

export const dynamic = "force-dynamic";

export default async function PagesAdmin({ searchParams }: { searchParams: { error?: string } }) {
    const pages = await db.select().from(sitePages).where(ne(sitePages.slug, "home")).orderBy(asc(sitePages.title));
    return (
        <div className="space-y-6 max-w-2xl">
            <h1 className="text-2xl font-bold">Pages</h1>
            <form action={editHome}><button className="btn-primary !py-3">Edit the homepage</button></form>
            <form action={createPage} className="flex gap-2">
                <input name="title" required placeholder="New page title" className="input-premium flex-1" />
                <button className="btn-dark">Create page</button>
            </form>
            {searchParams.error && <p className="text-red-700">{searchParams.error === "taken" ? "A page with that name already exists." : "That name is reserved. Choose another."}</p>}
            <ul className="space-y-2">
                {pages.map((p) => (
                    <li key={p.id} className="flex items-center justify-between gap-3 bg-white border border-[#e8e2dc] rounded-xl p-4">
                        <Link href={`/admin/pages/${p.id}`} className="font-bold">{p.title}</Link>
                        <span className="text-sm text-[#706e7a]">/{p.slug} · {p.published ? "Published" : "Draft"}</span>
                        <form action={deletePage.bind(null, p.id)}><button className="text-sm text-red-700">Delete</button></form>
                    </li>
                ))}
            </ul>
        </div>
    );
}
