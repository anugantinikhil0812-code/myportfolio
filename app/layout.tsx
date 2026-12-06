import type { Metadata } from 'next'
import { Sora, Manrope, JetBrains_Mono, Noto_Sans_Telugu, Noto_Sans_Devanagari } from 'next/font/google'
import './globals.css'
import Providers from '@/components/ui/Providers'
import { P } from '@/data/portfolio'
const disp = Sora({ subsets: ['latin'], weight: ['600', '700'], variable: '--font-disp' })
const ui = Manrope({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-ui' })
const te = Noto_Sans_Telugu({ subsets: ['telugu'], weight: ['400', '600'], variable: '--font-te', preload: false })
const hi = Noto_Sans_Devanagari({ subsets: ['devanagari'], weight: ['400', '600'], variable: '--font-hi', preload: false })
const jb = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-jb' })
const site = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
const ld = JSON.stringify({ '@context': 'https://schema.org', '@type': 'Person', name: P.name, jobTitle: P.role, email: P.email, address: P.location, url: site, sameAs: Object.values(P.socials).filter(Boolean) }).replace(/</g, '\\u003c')
export const metadata: Metadata = { metadataBase: new URL(site), title: `${P.name} | ${P.role}`, description: P.bio, openGraph: { title: P.name, description: P.bio } }
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`${disp.variable} ${ui.variable} ${jb.variable} ${te.variable} ${hi.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "try{var p=localStorage.getItem('pf-theme');if(p){var o=JSON.parse(p),s=document.documentElement.style;s.setProperty('--tbg',o.bg);s.setProperty('--tfg',o.fg);s.setProperty('--tacc',o.accent);s.setProperty('--tpanel',o.panel)}var t=localStorage.getItem('theme');if(t==='dark'||t==='light')document.documentElement.dataset.theme=t}catch(e){}" }} />
        <style>{`:root{--tbg:${P.theme.bg};--tfg:${P.theme.fg};--tacc:${P.theme.accent};--tpanel:${P.theme.panel}}`}</style>
      </head>
      <body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} /><Providers>{children}</Providers></body>
    </html>
  )
}
