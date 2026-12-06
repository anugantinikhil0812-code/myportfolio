import { AtSign, Calendar, Code2, Github, Globe, Instagram, Linkedin, Mail, MapPin, MessageCircle, Phone, Send, Twitter, Youtube } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { P } from '@/data/portfolio'
export type Channel = { key: string; label: string; value: string; href?: string; Icon: LucideIcon }
const url = (v: string) => (/^https?:\/\/\S+$/.test(v) ? v : undefined)
const handle = (v: string) => (/^@?[\w.-]{1,60}$/.test(v) ? v.replace(/^@/, '') : '')
const digits = (v: string) => v.replace(/[^\d+]/g, '')
const show = (v: string) => v.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
/** Every contact channel that has a value. Hrefs are built only from validated input. */
export function channels(): Channel[] {
  const c = P.contactInfo, s = P.socials, out: Channel[] = []
  const add = (key: string, label: string, value: string, href: string | undefined, Icon: LucideIcon) => { if (value) out.push({ key, label, value, href, Icon }) }
  add('email', 'Email', P.email, `mailto:${P.email}`, Mail)
  add('phone', 'Phone', c.phone, digits(c.phone) ? `tel:${digits(c.phone)}` : undefined, Phone)
  add('whatsapp', 'WhatsApp', c.whatsapp, digits(c.whatsapp) ? `https://wa.me/${digits(c.whatsapp).replace('+', '')}` : undefined, MessageCircle)
  add('telegram', 'Telegram', c.telegram, handle(c.telegram) ? `https://t.me/${handle(c.telegram)}` : url(c.telegram), Send)
  add('discord', 'Discord', c.discord, undefined, AtSign)
  add('linkedin', 'LinkedIn', show(s.linkedin), url(s.linkedin), Linkedin)
  add('github', 'GitHub', show(s.github), url(s.github), Github)
  add('x', 'X', show(s.x), url(s.x), Twitter)
  add('instagram', 'Instagram', c.instagram, handle(c.instagram) ? `https://instagram.com/${handle(c.instagram)}` : url(c.instagram), Instagram)
  add('youtube', 'YouTube', show(c.youtube), url(c.youtube), Youtube)
  add('leetcode', 'LeetCode', c.leetcode, handle(c.leetcode) ? `https://leetcode.com/u/${handle(c.leetcode)}` : url(c.leetcode), Code2)
  add('website', 'Website', show(c.website), url(c.website), Globe)
  add('booking', 'Book a call', show(c.booking), url(c.booking), Calendar)
  add('location', 'Location', c.address || P.location, `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.address || P.location)}`, MapPin)
  return out
}
