import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { ThemeProvider } from '@/components/theme-provider'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
})

export const metadata: Metadata = {
  title: {
    default: 'Mohan Prasath S | Personal Blog',
    template: '%s | Mohan Prasath S',
  },
  description: 'Personal blog and portfolio of Mohan Prasath S - Computer Science Engineering Student, Computer Networking Enthusiast, and Software Development Innovator.',
  keywords: ['Mohan Prasath S', 'Computer Networking', 'Software Development', 'Computer Science', 'Blog', 'Portfolio', 'CCNA', 'Raspberry Pi'],
  authors: [{ name: 'Mohan Prasath S' }],
  creator: 'Mohan Prasath S',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://mohanprasaths.dev',
    title: 'Mohan Prasath S | Personal Blog',
    description: 'Personal blog and portfolio of Mohan Prasath S - Computer Science Engineering Student, Computer Networking Enthusiast, and Software Development Innovator.',
    siteName: 'Mohan Prasath S',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mohan Prasath S | Personal Blog',
    description: 'Personal blog and portfolio of Mohan Prasath S - Computer Science Engineering Student, Computer Networking Enthusiast, and Software Development Innovator.',
    creator: '@mohanprasath17',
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
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <div className="relative flex min-h-screen flex-col">
            <Navigation />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}