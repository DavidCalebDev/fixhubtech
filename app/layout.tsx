import type { Metadata } from "next";
import { DM_Sans, Space_Grotesk } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import { MemojiSpriteDefs } from "@/components/shared/memoji";
import { SITE_CONFIG } from "@/lib/constants";
import "./globals.css";

const dmSans = DM_Sans({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
    variable: "--font-dm-sans",
    display: "swap",
});

const spaceGrotesk = Space_Grotesk({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
    variable: "--font-space-grotesk",
    display: "swap",
});

export const metadata: Metadata = {
    metadataBase: new URL("https://fixhubtech.com"),
    alternates: {
        canonical: "./",
    },
    title: {
        default: "FixHubTech — Digital experiences with personality",
        template: "%s | FixHubTech",
    },
    description:
        "FixHubTech (operated by FIXHUBTECH LIMITED) designs premium websites, booking experiences and custom business systems that turn first impressions into real enquiries, bookings and sales.",
    keywords: [
        "FixHubTech",
        "FIXHUBTECH LIMITED",
        "web design",
        "website development",
        "business website",
        "digital solutions",
        "booking systems",
        "web redesign",
        "landing page",
        "client portal",
    ],
    authors: [{ name: SITE_CONFIG.legalName, url: "https://fixhubtech.com" }],
    creator: SITE_CONFIG.legalName,
    publisher: SITE_CONFIG.legalName,
    openGraph: {
        type: "website",
        locale: "en_US",
        url: "https://fixhubtech.com",
        siteName: "FixHubTech",
        title: "FixHubTech — Software, Systems & Products",
        description:
            "Websites, booking experiences and custom business systems by FIXHUBTECH LIMITED.",
    },
    twitter: {
        card: "summary_large_image",
        title: "FixHubTech — Software, Systems & Products",
        description:
            "Websites, booking experiences and custom business systems by FIXHUBTECH LIMITED.",
    },
    robots: {
        index: true,
        follow: true,
    },
};

const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "FixHubTech",
    legalName: "FIXHUBTECH LIMITED",
    url: "https://fixhubtech.com",
    foundingLocation: {
        "@type": "Country",
        name: "Federal Republic of Nigeria",
    },
    identifier: {
        "@type": "PropertyValue",
        propertyID: "CAC Registration Number",
        value: "10096708",
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <ClerkProvider
            appearance={{
                variables: {
                    colorPrimary: "#4857f5",
                    colorBackground: "#ffffff",
                    colorText: "#171622",
                    colorTextSecondary: "#706e7a",
                    colorInputBackground: "#fbf8f3",
                    colorInputText: "#171622",
                    borderRadius: "1rem",
                },
            }}
        >
            <html
                lang="en"
                className={`${dmSans.variable} ${spaceGrotesk.variable}`}
                suppressHydrationWarning
            >
                <body className="min-h-screen bg-[#fbf8f3] text-[#171622] font-sans antialiased">
                    <script
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{
                            __html: JSON.stringify(organizationJsonLd),
                        }}
                    />
                    <MemojiSpriteDefs />
                    {children}
                </body>
            </html>
        </ClerkProvider>
    );
}
