export type Field = {
    key: string;
    label: string;
    kind?: "text" | "textarea" | "image" | "select" | "list";
    options?: string[];
    fields?: Field[];
};
export type Block = { id: string; type: string; hidden?: boolean; data: Record<string, any> };

const heading: Field = { key: "heading", label: "Heading" };
const text: Field = { key: "text", label: "Text", kind: "textarea" };
const theme: Field = { key: "theme", label: "Background", kind: "select", options: ["light", "white", "blue", "dark"] };
const align: Field = { key: "align", label: "Alignment", kind: "select", options: ["left", "center"] };
const button: Field[] = [
    { key: "buttonText", label: "Button text" },
    { key: "buttonLink", label: "Button link" },
];
const items = (label: string, fields: Field[]): Field => ({ key: "items", label, kind: "list", fields });

export const BLOCK_TYPES: Record<string, { label: string; fields: Field[] }> = {
    hero: { label: "Hero with 3D cube", fields: [heading, text, ...button, { key: "modules", label: "Cube labels (6, comma separated)" }] },
    platform: { label: "Example risk screen", fields: [heading, text] },
    statement: { label: "Large statement", fields: [text, theme] },
    capabilities: { label: "Capability grid", fields: [heading, items("Capabilities", [{ key: "title", label: "Title" }, text]), theme] },
    products: { label: "Products we own (from Products)", fields: [heading, text, theme] },
    work: { label: "Client work (from Portfolio)", fields: [heading, theme] },
    story: { label: "Founder story", fields: [heading, { key: "body", label: "Story", kind: "textarea" }, { key: "image", label: "Photo", kind: "image" }, theme] },
    founders: { label: "Founders and team", fields: [heading, items("People", [{ key: "name", label: "Name" }, { key: "role", label: "Role" }, { key: "photo", label: "Photo", kind: "image" }, { key: "bio", label: "Short story", kind: "textarea" }]), theme] },
    articles: { label: "Latest articles", fields: [heading, theme] },
    richtext: { label: "Text", fields: [heading, { key: "body", label: "Body", kind: "textarea" }, align, theme] },
    image: { label: "Image", fields: [{ key: "image", label: "Image", kind: "image" }, { key: "alt", label: "Description for screen readers" }, theme] },
    faq: { label: "Questions", fields: [heading, items("Questions", [{ key: "q", label: "Question" }, { key: "a", label: "Answer", kind: "textarea" }]), theme] },
    brief: { label: "Project enquiry form", fields: [heading, text, theme] },
    cta: { label: "Call to action", fields: [heading, ...button, theme] },
};

const b = (type: string, data: Record<string, any>): Block => ({ id: `default-${type}`, type, data });

export const DEFAULT_HOME: Block[] = [
    b("hero", { heading: "Systems that hold your business together.", text: "Risk management, operations, payments and automation, designed and built by FixHubTech.", buttonText: "Start a project", buttonLink: "/quote", modules: "Risk, Payments, Automation, Bookings, Dashboards, Mobile" }),
    b("platform", { heading: "Scattered records become one clear screen.", text: "An example of the systems we build." }),
    b("statement", { text: "FixHubTech is a technology company. We study how your work is done, build the system around it, and stay to support it after launch." }),
    b("capabilities", { heading: "What we build", items: [
        { title: "Risk management systems", text: "Record risks, assign owners, track actions, report upward." },
        { title: "Business systems", text: "One dashboard for records, teams and daily work." },
        { title: "Bookings and payments", text: "Customers reserve, order and pay online." },
        { title: "Automation and AI", text: "Repeated tasks handed to software." },
        { title: "Mobile apps", text: "Tools for your customers and your staff." },
        { title: "Websites", text: "New builds and redesigns that bring enquiries." },
    ] }),
    b("products", { heading: "Products we build, own and run", text: "Our own software, operated by FixHubTech.", theme: "dark" }),
    b("work", { heading: "Client work" }),
    b("story", { heading: "Our story", body: "FIXHUBTECH LIMITED was incorporated in Nigeria on 30 December 2026 (RC 10096708).", theme: "white" }),
    b("founders", { heading: "The founders", theme: "white", items: [
        { name: "Joshua Caleb", role: "Co-founder, CEO and CTO", photo: "", bio: "" },
        { name: "David", role: "Co-founder and Director", photo: "", bio: "" },
    ] }),
    b("articles", { heading: "From the team" }),
    b("faq", { heading: "Questions", items: [
        { q: "Do you only build websites?", a: "No. We also build business systems, risk management systems, apps and automation." },
        { q: "How much will it cost?", a: "You get a clear scope and quote before work begins." },
    ] }),
    b("brief", { heading: "Tell us what you need", text: "Send a short brief and we will reply.", theme: "white" }),
    b("cta", { heading: "What should your system do?", buttonText: "Chat on WhatsApp", buttonLink: "https://wa.me/2349060990946", theme: "blue" }),
];

export const RESERVED_SLUGS = ["home", "about", "admin", "api", "articles", "audit", "consultation", "contact", "dashboard", "faq", "industries", "portfolio", "preview", "pricing", "privacy", "products", "quote", "services", "sign-in", "sign-up", "terms"];

export const slugify = (v: string) => v.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 150);

/** Blocks links such as javascript: URLs typed into the editor. */
export const safeHref = (v?: string) => (v && /^(https?:\/\/|\/(?!\/)|#|mailto:|tel:)/i.test(v.trim()) ? v.trim() : "#");
