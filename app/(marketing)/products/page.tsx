import { Blocks } from "@/components/site/block-renderer";

export const revalidate = 60;
export const metadata = { title: "Products" };

export default function ProductsPage() {
    return <Blocks blocks={[{ id: "p", type: "products", data: { heading: "Products we build, own and run", text: "Our own software, operated by FixHubTech." } }]} />;
}
