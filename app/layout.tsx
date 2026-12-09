import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Omar Tarboush - Senior Flutter Developer",
    template: "%s - Omar Tarboush",
  },
  description:
    "Senior Flutter developer, AI graduate, and founder of Tarboush Tech, with production apps across Flutter, GetX, Riverpod, Firebase, offline sync, REST, GraphQL, NestJS, and Next.js.",
  openGraph: {
    title: "Omar Tarboush - Senior Flutter Developer",
    description:
      "Production mobile apps, secure workflows, Firebase systems, and polished Flutter interfaces.",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
