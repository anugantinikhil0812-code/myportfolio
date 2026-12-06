export const track = (e: string) => { try { navigator.sendBeacon('/api/track', JSON.stringify({ e })) } catch { /* analytics must never break the page */ } }
