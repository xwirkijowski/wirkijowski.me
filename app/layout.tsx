import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { HoverSfx } from "@/components/hover-sfx";
import { SoundProvider } from "@/lib/sound-context";
import clsx from "clsx";
import type { Metadata } from "next";
import { Geist_Mono, Geist_Pixel, Inter_Tight } from "next/font/google";
import "@/styles/globals.css";
import { ThemeProvider } from "next-themes";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin", "latin-ext"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "latin-ext"],
});

const geistPixel = Geist_Pixel({
  variable: "--font-geist-pixel",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  description: "Under construction",
  robots: {
    index: false,
  },
};

const OVERLAY_CLASS = "z-99 h-16 fixed left-0 right-0 from-background to-transparent bg-linear-to-b backdrop-blur-[2px] decorator mask-[linear-gradient(transparent,#000_0_40%,transparent)]";

const Overlay = () => (
  <>
    <div className={clsx(OVERLAY_CLASS, "top-0")}></div>
    <div className={clsx(OVERLAY_CLASS, "bottom-0 -scale-y-100")}></div>
  </>
)

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} ${geistMono.variable} ${geistPixel.variable} font-sans h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col font-mono">
        <ThemeProvider storageKey={"wxme_theme"}>
          <SoundProvider>
            <HoverSfx />
            <Header />
            <Overlay />
            {children}
            <Footer />
          </SoundProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
