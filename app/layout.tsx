import type { Metadata } from "next";
import { DM_Sans, Space_Grotesk } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import { MemojiSpriteDefs } from "@/components/shared/memoji";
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
    title: {
        default: "FixHub Technology — Digital experiences with personality",
        template: "%s | FixHub Technology",
    },
    description:
        "FixHub Technology designs premium websites, booking experiences and custom business systems that turn first impressions into real enquiries, bookings and sales.",
    keywords: [
        "web design",
        "website development",
        "business website",
        "digital solutions",
        "booking systems",
        "web redesign",
        "landing page",
        "client portal",
        "FixHub Technology",
    ],
    authors: [{ name: "FixHub Technology" }],
    creator: "FixHub Technology",
    openGraph: {
        type: "website",
        locale: "en_US",
        url: "https://fixhubtech.com",
        siteName: "FixHub Technology",
        title: "FixHub Technology — Websites & Business Systems",
        description:
            "Websites, booking experiences and custom business systems that help businesses grow.",
    },
    twitter: {
        card: "summary_large_image",
        title: "FixHub Technology — Websites & Business Systems",
        description:
            "Websites, booking experiences and custom business systems that help businesses grow.",
    },
    robots: {
        index: true,
        follow: true,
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
                    <MemojiSpriteDefs />
                    {children}
                </body>
            </html>
        </ClerkProvider>
    );
}
