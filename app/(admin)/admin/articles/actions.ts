"use server";

import { and, eq, ne } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { articles } from "@/db/schema";
import { slugify } from "@/lib/blocks";
import { requireAdmin } from "@/lib/require-admin";

const str = (v: unknown, max = 100_000) => String(v ?? "").trim().slice(0, max);

export async function saveArticle(id: string | null, data: Record<string, any>): Promise<{ error?: string }> {
    await requireAdmin();
    const title = str(data.title, 255);
    const slug = slugify(str(data.slug) || title);
    if (!title || !slug) return { error: "Add a title." };
    const clash = await db.select({ id: articles.id }).from(articles).where(id ? and(eq(articles.slug, slug), ne(articles.id, id)) : eq(articles.slug, slug));
    if (clash.length) return { error: "Another article already uses that web address." };
    const status = data.status === "published" ? "published" : "draft";
    const [old] = id ? await db.select().from(articles).where(eq(articles.id, id)) : [];
    const values = {
        title, slug, status,
        excerpt: str(data.excerpt, 500), coverUrl: str(data.coverUrl, 1000), body: str(data.body), author: str(data.author, 160),
        publishedAt: status === "published" ? old?.publishedAt ?? new Date() : old?.publishedAt ?? null,
        updatedAt: new Date(),
    };
    if (id) await db.update(articles).set(values).where(eq(articles.id, id));
    else {
        const [row] = await db.insert(articles).values(values).returning();
        revalidatePath("/", "layout");
        redirect(`/admin/articles/${row.id}`);
    }
    revalidatePath("/", "layout");
    return {};
}

export async function deleteArticle(id: string) {
    await requireAdmin();
    await db.delete(articles).where(eq(articles.id, id));
    revalidatePath("/", "layout");
    redirect("/admin/articles");
}
