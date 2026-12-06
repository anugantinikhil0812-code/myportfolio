import raw from './portfolio.json'
export type Project = { slug: string; title: string; hook: string; category: 'AI / ML' | 'Full-Stack' | 'Systems'; stack: string[]; impact: string; problem: string; challenges: { t: string; s: string }[]; flow: string[]; github: string; demo?: string; images?: string[] }
export type Portfolio = { name: string; role: string; location: string; availability: string; bio: string; photo: string; achievements: { title: string; detail: string; year: string; link?: string }[]; tags: string[]; contactInfo: { phone: string; whatsapp: string; telegram: string; discord: string; instagram: string; youtube: string; leetcode: string; website: string; booking: string; address: string }; contactReasons: string[]; posts: { title: string; date: string; summary: string; body: string }[]; openToWork: boolean; headline: string[]; highlights: { label: string; title: string }[]; stats: { value: string; label: string }[]; lookingFor: string[]; events: { date: string; title: string; detail: string; link?: string }[]; articles: { title: string; source: string; date: string; summary: string; link?: string }[]; testimonials: { quote: string; name: string; role: string }[]; philosophy: string; focus: string; education: string; email: string; resume: string; socials: { github: string; linkedin: string; x: string }; stack: { name: string; items: string[] }[]; experience: { when: string; what: string; where: string }[]; projects: Project[]; theme: { name: string; bg: string; fg: string; accent: string; panel: string }; sections: Record<'about' | 'projects' | 'stack' | 'more' | 'timeline' | 'terminal' | 'contact', boolean> }
// All content lives in portfolio.json. Edit it here or from /admin.
const portfolio = raw as unknown as Omit<Portfolio, 'socials'> & { socials?: Partial<Record<keyof Portfolio['socials'], unknown>> }
const socialUrl = (value: unknown) => {
  const input = typeof value === 'string' ? value.trim() : ''
  const url = /^www\./i.test(input) ? `https://${input}` : input
  return /^https?:\/\/\S+$/i.test(url) ? url : ''
}

export const P: Portfolio = {
  ...portfolio,
  socials: {
    ...portfolio.socials,
    github: socialUrl(portfolio.socials?.github),
    linkedin: socialUrl(portfolio.socials?.linkedin),
    x: socialUrl(portfolio.socials?.x),
  },
}
