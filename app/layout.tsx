import type { Metadata } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import { AppShell } from "@/components/shell/AppShell";
import { PwaRegistrar } from "@/components/shell/PwaRegistrar";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tatan: 540+ Free Online Tools, No Sign-Up",
  description:
    "546 free tools to edit photos, compress images, merge and sign PDFs, clean up data, format code and convert files. All processed directly inside your browser.",
  authors: [{ name: "Subhadeep Roy (Tatan)", url: "https://subhadeep-in-three-dimensions.vercel.app/" }],
  creator: "Subhadeep Roy (Tatan)",
  publisher: "Subhadeep Roy (Tatan)",
  openGraph: {
    title: "Tatan: 540+ Free Online Tools, No Sign-Up",
    description: "546 free tools crafted by Subhadeep Roy (Tatan). All processed directly inside your browser.",
    url: "https://subhadeep-in-three-dimensions.vercel.app/",
    siteName: "Tatan Utility Studio",
    type: "website",
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("tatan:theme");if(t==="dark"||t==="light")document.documentElement.dataset.theme=t;}catch(e){}`,
          }}
        />
      </head>
      <body
        className="min-h-full"
        style={{ fontFeatureSettings: '"cv11", "ss01", "ss03"' }}
      >
        <PwaRegistrar />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
