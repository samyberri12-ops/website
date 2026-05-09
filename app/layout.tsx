import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'John Doe | Full Stack Developer',
  description: 'Portfolio of John Doe - Full Stack Developer specializing in React, Node.js, and modern web technologies.',
  keywords: ['portfolio', 'web developer', 'full stack', 'react', 'next.js'],
  authors: [{ name: 'John Doe' }],
  openGraph: {
    title: 'John Doe | Full Stack Developer',
    description: 'Portfolio of John Doe - Full Stack Developer specializing in React, Node.js, and modern web technologies.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        {children}
      </body>
    </html>
  )
}
