import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { PageBuilder } from "@/components/admin/cms/page-builder";
import { db } from "@/db";
import { sitePages } from "@/db/schema";
import { Block } from "@/lib/blocks";

export const dynamic = "force-dynamic";

export default async function EditPage({ params }: { params: { id: string } }) {
    const [page] = await db.select().from(sitePages).where(eq(sitePages.id, params.id));
    if (!page) notFound();
    return <PageBuilder id={page.id} title={page.title} slug={page.slug} initial={page.draft as Block[]} />;
}
