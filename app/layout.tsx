import type { Metadata } from "next";
import { Readex_Pro } from "next/font/google";
import "./globals.css";

const readex = Readex_Pro({
  subsets: ["latin", "arabic"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-readex",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Omar Tarboush - Senior Flutter Developer",
    template: "%s - Omar Tarboush",
  },
  description:
    "Senior Flutter developer and AI graduate. Sole developer on production apps for hotels and healthcare; builds offline-first apps with their backends.",
  openGraph: {
    title: "Omar Tarboush - Senior Flutter Developer",
    description:
      "Shipped Flutter apps you can try on the page: a 3D phone, an offline-sync simulator, and a role demo.",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: "Omar Tarboush",
    jobTitle: "Senior Flutter Developer",
    email: "mailto:omartarboush191@gmail.com",
    address: { "@type": "PostalAddress", addressLocality: "Damascus", addressCountry: "SY" },
    sameAs: ["https://sy.linkedin.com/in/omar-tarboush"],
    knowsLanguage: ["ar", "en"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning className={`dark ${readex.variable} antialiased`}>
      <head>
        {/* Apply a saved light theme before first paint; dark is the default. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("theme")==="light"){var e=document.documentElement;e.classList.remove("dark");e.classList.add("light")}}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-dvh">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
