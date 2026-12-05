import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import "@/styles/globals.css";
import { ThemeProvider } from "next-themes";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  description: "Under construction",
  robots: {
    index: false,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} font-sans h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full p-4 flex flex-col font-mono">
        <ThemeProvider storageKey={"wxme_theme"}>
          <Header />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
