import "./globals.css";
import Providers from "@/components/providers";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { LOCALES, routing } from "@/i18n/routing";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: LOCALES }>;
};

export async function generateMetadata(params: { locale: LOCALES }) {
  const { locale } = params;
  const t = await getTranslations({ locale });

  return {
    title: "Rose Store",
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);
  return (
    <html lang="en">
      <body className={` antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
