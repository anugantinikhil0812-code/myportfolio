export const kvOn = () => !!(process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN)
export async function kv(cmds: (string | number)[][]): Promise<{ result: unknown }[]> {
  const r = await fetch(`${process.env.UPSTASH_REDIS_REST_URL}/pipeline`, { method: 'POST', headers: { Authorization: `Bearer ${process.env.UPSTASH_REDIS_REST_TOKEN}` }, body: JSON.stringify(cmds), cache: 'no-store' })
  if (!r.ok) throw new Error('kv failed'); return r.json()
}
