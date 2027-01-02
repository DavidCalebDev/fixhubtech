import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Blocks } from "@/components/site/block-renderer";
import { Block } from "@/lib/blocks";
import { getPage } from "@/lib/cms";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
    const page = await getPage(params.slug);
    return page?.published ? { title: page.title } : {};
}

export default async function CustomPage({ params }: { params: { slug: string } }) {
    const page = await getPage(params.slug);
    if (!page?.published) notFound();
    return <Blocks blocks={page.published as Block[]} />;
}
