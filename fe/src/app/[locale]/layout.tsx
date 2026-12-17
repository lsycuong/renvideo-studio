import { NextIntlClientProvider, hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import type { Metadata } from "next";
import { loadMessages } from "@/lib/i18n-loader";
import "./globals.css";
import { fontMap } from "./fonts";
import { ThemeProvider } from "next-themes";
import { GoogleOAuthProvider } from "@react-oauth/google";
import AuthProvider from "@/components/ui/auth/auth-provider";

const client_id = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  if (!locale) notFound();

  return {
    title: "OMni AI",
    description: "",
    openGraph: {
      title: "OMni AI",
      description:
        "OMni AI | Providing international-standard plastic production and packaging solutions.",
      locale: `${locale}_VN`,
      type: "website",
      url: "https://opthousand.com",
      siteName: "OMni AI",
      images: [
        {
          url: "/assets/images/lightblack.jpg",
          width: 1200,
          height: 630,
          alt: "OMni AI Preview",
        },
      ],
    },
    metadataBase: new URL("https://opthousand.com"),
    icons: {
      icon: "/favicon.ico",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) notFound();

  const messages = await loadMessages(locale);
  const fontConfig = fontMap["Roboto" as keyof typeof fontMap];
  const fontClass = fontConfig?.className ?? "";

  return (
    <html lang={locale} suppressHydrationWarning className={fontClass}>
      <body>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <GoogleOAuthProvider clientId={client_id}>
            <ThemeProvider attribute="class" defaultTheme="dark">
              <AuthProvider>{children}</AuthProvider>
            </ThemeProvider>
          </GoogleOAuthProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
