import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { locales } from '@/i18n';
import { TenantProvider } from '@/contexts/TenantContext';
import { BookingProvider } from '@/contexts/BookingContext';
import Navigation from '@/components/sections/Navigation';
import Footer from '@/components/sections/Footer';
import '../globals.css';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // Ensure that the incoming `locale` is valid
  if (!locales.includes(locale as any)) {
    notFound();
  }

  // Providing all messages to the client
  // side is the easiest way to get started
  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className="antialiased" suppressHydrationWarning>
        <NextIntlClientProvider messages={messages}>
          <TenantProvider>
            <BookingProvider>
              <Navigation />
              <main className="min-h-screen">{children}</main>
              <Footer />
            </BookingProvider>
          </TenantProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

