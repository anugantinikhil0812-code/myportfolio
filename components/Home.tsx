import Nav from '@/components/sections/Nav'
import Hero from '@/components/sections/Hero'
import Marquee from '@/components/sections/Marquee'
import About from '@/components/sections/About'
import Projects from '@/components/sections/Projects'
import Stack from '@/components/sections/Stack'
import More from '@/components/sections/More'
import Timeline from '@/components/sections/Timeline'
import Terminal from '@/components/interactive/Terminal'
import Contact from '@/components/sections/Contact'
import Footer from '@/components/sections/Footer'
import CommandPalette from '@/components/interactive/CommandPalette'
import { P } from '@/data/portfolio'
export default function Home() {
  const s = P.sections
  return (
    <>
      <Nav />
      <main><Hero /><Marquee />{s.about && <About />}{s.projects && <Projects />}{s.stack && <Stack />}{s.more && <More />}{s.timeline && <Timeline />}{s.terminal && <Terminal />}{s.contact && <Contact />}</main>
      <Footer /><CommandPalette />
    </>
  )
}
