import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'રીમોટ — Control Everything, Effortlessly',
  description: 'Experience seamless smart home control with રીમોટ. One intuitive device connects to everything you own.',
  keywords: ['smart remote', 'universal remote', 'smart home', 'home automation', 'remote control'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
        <script src="https://checkout.razorpay.com/v1/checkout.js" async></script>
      </head>
      <body>{children}</body>
    </html>
  )
}