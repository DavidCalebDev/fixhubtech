import Link from "next/link";
import { db } from "@/db";
import { products } from "@/db/schema";

export const dynamic = "force-dynamic";

export default async function ProductsAdmin() {
    const rows = await db.select().from(products);
    return (
        <div className="space-y-4 max-w-2xl">
            <div className="flex justify-between items-center"><h1 className="text-2xl font-bold">Products we own</h1><Link className="btn-primary !py-2" href="/admin/products/new">New</Link></div>
            {rows.map((r) => (
                <Link key={r.id} href={`/admin/products/${r.id}`} className="flex justify-between gap-3 bg-white border border-[#e8e2dc] rounded-xl p-4">
                    <strong>{r.name}</strong><span className="text-sm text-[#706e7a]">{r.stage} · {r.isPublished ? "Published" : "Hidden"}</span>
                </Link>
            ))}
        </div>
    );
}
