import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Projects from '@/components/Projects'
import Experience from '@/components/Experience'
import Blog from '@/components/Blog'
import dynamic from 'next/dynamic'

const CalendarPreview = dynamic(() => import('@/components/CalendarPreview'), { ssr: false })
import Footer from '@/components/Footer'

const title = 'Karan Nagpal — Full-Stack & Gen AI Engineer'
const description =
  'I build full-stack applications, AI-powered products, and scalable software systems.'
const ogImage = {
  url: '/og-image.png',
  width: 1200,
  height: 630,
  alt: 'Karan Nagpal — Full-Stack & Gen AI Engineer',
}

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Karan Nagpal',
    title,
    description,
    locale: 'en_US',
    images: [ogImage],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [ogImage],
  },
}

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Projects />
      <Experience />
      <CalendarPreview />
      <Blog />
    
      <Footer />
    </main>
  )
}
