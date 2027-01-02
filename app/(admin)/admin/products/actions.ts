"use server";

import { and, eq, ne } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { products } from "@/db/schema";
import { slugify } from "@/lib/blocks";
import { requireAdmin } from "@/lib/require-admin";

const str = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);

export async function saveProduct(id: string | null, data: Record<string, any>): Promise<{ error?: string }> {
    await requireAdmin();
    const name = str(data.name, 160);
    const slug = slugify(name);
    if (!slug) return { error: "Add a name." };
    const clash = await db.select({ id: products.id }).from(products).where(id ? and(eq(products.slug, slug), ne(products.id, id)) : eq(products.slug, slug));
    if (clash.length) return { error: "A product with that name already exists." };
    const values = {
        name, slug,
        tagline: str(data.tagline, 600), imageUrl: str(data.imageUrl, 1000), url: str(data.url, 1000), category: str(data.category, 100),
        stage: str(data.stage, 40) || "In development",
        isPublished: data.visibility === "published",
        sortOrder: Number.parseInt(data.sortOrder, 10) || 0,
        updatedAt: new Date(),
    };
    if (id) await db.update(products).set(values).where(eq(products.id, id));
    else {
        const [row] = await db.insert(products).values(values).returning();
        revalidatePath("/", "layout");
        redirect(`/admin/products/${row.id}`);
    }
    revalidatePath("/", "layout");
    return {};
}

export async function deleteProduct(id: string) {
    await requireAdmin();
    await db.delete(products).where(eq(products.id, id));
    revalidatePath("/", "layout");
    redirect("/admin/products");
}
