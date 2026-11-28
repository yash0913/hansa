import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'HANSA BANQUETS | Thane celebrations, made memorable',
  description: 'A/C and Non A/C banquet hall in Chendani Koliwada, Thane West for weddings, birthdays, baby showers, exhibitions and family celebrations.',
  keywords: ['Hansa Banquets', 'banquet hall Thane', 'wedding hall Thane', 'Chendani Koliwada'],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>
}
