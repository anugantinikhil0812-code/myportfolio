import type { MetadataRoute } from 'next'
import { P } from '@/data/portfolio'
import { slug } from '@/lib/slug'
export default function sitemap(): MetadataRoute.Sitemap { const u = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'; return [{ url: u, lastModified: new Date() }, ...P.posts.map(p => ({ url: `${u}/blog/${slug(p.title)}`, lastModified: new Date() }))] }
