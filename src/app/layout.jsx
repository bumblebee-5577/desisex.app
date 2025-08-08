
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import { SidebarProvider } from '@/components/ui/sidebar';
import { LanguageProvider } from '@/context/language-context';
import { Toaster } from '@/components/ui/toaster';
import AgeVerificationModal from '@/components/age-verification-modal';
import AppBodyContent from '@/components/app-body-content';
import Footer from '@/components/footer';


const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://desisex.app';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'desisex.app | Real Indian Adult Content Online | desisex.app',
    template: '%s | desisex.app',
  },
  description: 'Watch real desi sex videos at desisex.app featuring bold Indian couples, bhabhis, and homemade adult content in full HD. 100% authentic, uncensored, and updated daily for nonstop pleasure.',
  keywords: ['desi sex', 'indian porn', 'adult videos', 'porn', 'free porn', 'xxx movies', 'sex videos', 'desisex.app'],
  robots: {
    index: true,
    follow: true,
    noodp: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'desisex.app | Real Indian Adult Content Online | desisex.app',
    description: 'Watch real desi sex videos at desisex.app featuring bold Indian couples, bhabhis, and homemade adult content in full HD. 100% authentic, uncensored, and updated daily for nonstop pleasure.',
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'desisex.app',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'desisex.app | Real Indian Adult Content Online | desisex.app',
    description: 'Watch real desi sex videos at desisex.app featuring bold Indian couples, bhabhis, and homemade adult content in full HD. 100% authentic, uncensored, and updated daily for nonstop pleasure.',
  },
};


export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><rect width=%22100%22 height=%22100%22 rx=%2220%22 fill=%22hsl(2 73% 47%)%22></rect><text x=%2250%%22 y=%2250%%22 dominant-baseline=%22central%22 text-anchor=%22middle%22 font-size=%2240%22 font-family=%22sans-serif%22>desi</text></svg>" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased min-h-screen bg-background flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <LanguageProvider>
            <SidebarProvider defaultOpen={false} className="flex flex-col flex-grow">
                <AppBodyContent>
                    {children}
                </AppBodyContent>
                <Footer />
                <Toaster />
                <AgeVerificationModal />
            </SidebarProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
