import { Blocks } from "@/components/site/block-renderer";
import { Block, DEFAULT_HOME } from "@/lib/blocks";
import { getPage } from "@/lib/cms";

export const revalidate = 60;

export default async function HomePage() {
    const page = await getPage("home");
    return <Blocks blocks={(page?.published as Block[] | null) ?? DEFAULT_HOME} />;
}
