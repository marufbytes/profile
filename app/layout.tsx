import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";
import { getBlogPosts, getProfile } from "@/lib/data";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfile();
  const titleDefault =
    profile.seoTitle || `${profile.name} — Software Engineer & Researcher`;
  const description = profile.seoDescription || profile.bio;

  return {
    title: {
      default: titleDefault,
      template: `%s | ${profile.name}`,
    },
    description,
    metadataBase: new URL(profile.website || "https://marufahammed.me"),
    openGraph: {
      title: titleDefault,
      description,
      url: profile.website,
      siteName: profile.name,
      locale: "en_US",
      type: "website",
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [profile, publishedBlogs] = await Promise.all([
    getProfile(),
    getBlogPosts({ onlyPublished: true }),
  ]);

  const showBlogsLink = Boolean(profile.showBlogs && publishedBlogs.length > 0);

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50/80 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
        <ThemeProvider>
          <Navbar
            name={profile.name}
            cvUrl={profile.cvUrl}
            logoUrl={profile.logoUrl}
            showBlogsLink={showBlogsLink}
          />
          <main className="flex-1">{children}</main>
          <Footer profile={profile} showBlogsLink={showBlogsLink} />
        </ThemeProvider>
      </body>
    </html>
  );
}
