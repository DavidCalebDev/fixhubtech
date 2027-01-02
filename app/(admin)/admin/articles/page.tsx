import Link from "next/link";
import { db } from "@/db";
import { articles } from "@/db/schema";

export const dynamic = "force-dynamic";

export default async function ArticlesAdmin() {
    const rows = await db.select().from(articles);
    return (
        <div className="space-y-4 max-w-2xl">
            <div className="flex justify-between items-center"><h1 className="text-2xl font-bold">Articles</h1><Link className="btn-primary !py-2" href="/admin/articles/new">New</Link></div>
            {rows.map((r) => (
                <Link key={r.id} href={`/admin/articles/${r.id}`} className="flex justify-between gap-3 bg-white border border-[#e8e2dc] rounded-xl p-4">
                    <strong>{r.title}</strong><span className="text-sm text-[#706e7a]">{r.status}</span>
                </Link>
            ))}
        </div>
    );
}
