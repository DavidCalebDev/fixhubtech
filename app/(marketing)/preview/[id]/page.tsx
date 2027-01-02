import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { Blocks } from "@/components/site/block-renderer";
import { db } from "@/db";
import { sitePages } from "@/db/schema";
import { Block } from "@/lib/blocks";
import { requireAdmin } from "@/lib/require-admin";

export const dynamic = "force-dynamic";
export const metadata = { robots: { index: false } };

export default async function PreviewPage({ params }: { params: { id: string } }) {
    await requireAdmin();
    const [page] = await db.select().from(sitePages).where(eq(sitePages.id, params.id));
    if (!page) notFound();
    return <Blocks blocks={page.draft as Block[]} />;
}
