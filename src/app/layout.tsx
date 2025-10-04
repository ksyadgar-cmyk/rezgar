// src/app/layout.tsx
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'بوکان‌کات - سیستم مدیریت آرایشگاه',
    template: '%s | بوکان‌کات'
  },
  description: 'سیستم مدیریت یکپارچه آرایشگاه‌های بوکان - رزرو آنلاین نوبت، مدیریت آرایشگران و خدمات زیبایی',
  keywords: ['آرایشگاه', 'بوکان', 'مدیریت', 'نوبت‌دهی', 'رزرو آنلاین', 'آرایشگر', 'سالن زیبایی'],
  authors: [{ name: 'بوکان‌کات' }],
  metadataBase: new URL('https://bokancut.vercel.app'),
  openGraph: {
    title: 'بوکان‌کات - سیستم مدیریت آرایشگاه',
    description: 'سیستم مدیریت یکپارچه آرایشگاه‌های بوکان - رزرو آنلاین نوبت',
    url: 'https://bokancut.vercel.app',
    siteName: 'بوکان‌کات',
    locale: 'fa_IR',
    type: 'website',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'بوکان‌کات - سیستم مدیریت آرایشگاه',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'بوکان‌کات - سیستم مدیریت آرایشگاه',
    description: 'سیستم مدیریت یکپارچه آرایشگاه‌های بوکان',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  manifest: '/manifest.json',
  verification: {
    google: 'your-google-verification-code', // اضافه کنید اگر دارید
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#7c3aed',
  colorScheme: 'light',
}

interface RootLayoutProps {
  children: React.ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <head>
        {/* Preload critical resources */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        
        {/* PWA Meta Tags */}
        <meta name="application-name" content="بوکان‌کات" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="بوکان‌کات" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="msapplication-TileColor" content="#7c3aed" />
        <meta name="msapplication-tap-highlight" content="no" />
        
        {/* Favicon */}
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        
        {/* Structured Data برای سئو */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              "name": "بوکان‌کات",
              "description": "سیستم مدیریت یکپارچه آرایشگاه‌های بوکان",
              "url": "https://bokancut.vercel.app",
              "areaServed": "بوکان و حومه",
              "serviceType": "خدمات آرایشگاهی",
              "provider": {
                "@type": "Organization",
                "name": "بوکان‌کات"
              },
              "contactPoint": {
                "@type": "ContactPoint",
                "contactType": "customer service",
                "availableLanguage": "fa"
              }
            })
          }}
        />
      </head>
      <body 
        className="
          antialiased 
          scroll-smooth 
          bg-gradient-to-br 
          from-gray-50 
          via-white 
          to-purple-50/30
          font-sans
          text-gray-900
          overflow-x-hidden
        "
        suppressHydrationWarning
      >
        {/* Main Content */}
        <div className="min-h-screen w-full">
          {children}
        </div>
        
        {/* Performance Monitoring */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if (typeof window !== 'undefined') {
                // Performance monitoring
                window.addEventListener('load', function() {
                  setTimeout(function() {
                    const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
                    console.log('Page load time:', loadTime + 'ms');
                  }, 0);
                });
              }
            `,
          }}
        />
      </body>
    </html>
  )
}