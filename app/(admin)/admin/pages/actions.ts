"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { sitePages } from "@/db/schema";
import { BLOCK_TYPES, Block, DEFAULT_HOME, RESERVED_SLUGS, slugify } from "@/lib/blocks";
import { requireAdmin } from "@/lib/require-admin";

export async function createPage(formData: FormData) {
    await requireAdmin();
    const title = String(formData.get("title") ?? "").trim();
    const slug = slugify(title);
    if (!slug || RESERVED_SLUGS.includes(slug)) redirect("/admin/pages?error=name");
    const [page] = await db.insert(sitePages).values({ title, slug, draft: [] }).onConflictDoNothing().returning();
    if (!page) redirect("/admin/pages?error=taken");
    redirect(`/admin/pages/${page.id}`);
}

export async function editHome() {
    await requireAdmin();
    await db.insert(sitePages).values({ title: "Home", slug: "home", draft: DEFAULT_HOME }).onConflictDoNothing();
    const [home] = await db.select().from(sitePages).where(eq(sitePages.slug, "home"));
    redirect(`/admin/pages/${home.id}`);
}

export async function savePage(id: string, blocks: Block[], publish: boolean) {
    await requireAdmin();
    if (!Array.isArray(blocks) || blocks.some((b) => !BLOCK_TYPES[b?.type] || typeof b.data !== "object") || JSON.stringify(blocks).length > 500_000) {
        return { ok: false };
    }
    await db.update(sitePages)
        .set({ draft: blocks, ...(publish ? { published: blocks } : {}), updatedAt: new Date() })
        .where(eq(sitePages.id, id));
    revalidatePath("/", "layout");
    return { ok: true };
}

export async function deletePage(id: string) {
    await requireAdmin();
    await db.delete(sitePages).where(eq(sitePages.id, id));
    revalidatePath("/", "layout");
    redirect("/admin/pages");
}
