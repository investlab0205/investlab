import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Locale, siteConfig } from "@/config/site";

export function generateStaticParams() {
  return siteConfig.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!siteConfig.locales.includes(locale as Locale)) {
    notFound();
  }

  const typedLocale = locale as Locale;

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar locale={typedLocale} />
      <main className="flex-1">{children}</main>
      <Footer locale={typedLocale} />
    </div>
  );
}
