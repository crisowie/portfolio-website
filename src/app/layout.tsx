import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chris Otasowie — Fullstack Software Engineer & AI Automation Engineer",
  description:
    "Portfolio of Chris Otasowie (OTAX Technologies) — Fullstack Software Engineer & AI Automation Engineer building web, mobile, backend systems, and AI workflows.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="dark h-full antialiased">
      <body className="min-h-full flex flex-col bg-zinc-950 text-zinc-100">
        {children}
      </body>
    </html>
  );
}
