import fs from 'node:fs/promises'
import path from 'node:path'
/** Saves a file to the repo via the GitHub API (production) or to disk (local dev). */
export async function saveFile(file: string, buf: Buffer, message: string): Promise<{ ok: true } | { ok: false; error: string; status: number }> {
  const t = process.env.GITHUB_TOKEN, r = process.env.GITHUB_REPO
  if (t && r) {
    const url = `https://api.github.com/repos/${r}/contents/${file}`, branch = process.env.GITHUB_BRANCH || 'main', h = { Authorization: `Bearer ${t}`, Accept: 'application/vnd.github+json' }
    const cur = await fetch(`${url}?ref=${branch}`, { headers: h, cache: 'no-store' }), sha = cur.ok ? (await cur.json()).sha : undefined
    const put = await fetch(url, { method: 'PUT', headers: h, body: JSON.stringify({ message, content: buf.toString('base64'), branch, sha }) })
    return put.ok ? { ok: true } : { ok: false, error: `GitHub rejected the upload (${put.status}). Check the token's access to the repo.`, status: 502 }
  }
  if (process.env.NODE_ENV === 'production') return { ok: false, error: 'Storage not configured. Set GITHUB_TOKEN and GITHUB_REPO.', status: 500 }
  const full = path.join(process.cwd(), file); await fs.mkdir(path.dirname(full), { recursive: true }); await fs.writeFile(full, buf)
  return { ok: true }
}
export const ghConf = () => { const t = process.env.GITHUB_TOKEN, r = process.env.GITHUB_REPO; return t && r ? { repo: r, branch: process.env.GITHUB_BRANCH || 'main', h: { Authorization: `Bearer ${t}`, Accept: 'application/vnd.github+json' } } : null }
