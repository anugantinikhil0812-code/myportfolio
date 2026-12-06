export type ThemeColors = { name: string; bg: string; fg: string; accent: string; panel: string }
// bg = page background, fg = text, accent = highlights and buttons, panel = photo frame and ticker band.
export const THEMES: ThemeColors[] = [
  { name: 'Charcoal & Pearl', bg: '#202833', fg: '#EAE0C8', accent: '#D4A857', panel: '#2E3A4C' },
  { name: 'Pearl & Charcoal', bg: '#EAE0C8', fg: '#202833', accent: '#B3541E', panel: '#202833' },
  { name: 'Wine & Ivory', bg: '#1B0B10', fg: '#F1E8DC', accent: '#C9A45C', panel: '#6B1F2E' },
  { name: 'Midnight & Champagne', bg: '#0F1626', fg: '#EFE6D2', accent: '#C8A96A', panel: '#1F2D4D' },
  { name: 'Forest & Cream', bg: '#14231D', fg: '#EFE9D8', accent: '#D1A24C', panel: '#1F4A3A' },
  { name: 'Espresso & Latte', bg: '#231813', fg: '#EFE1CF', accent: '#D08A4E', panel: '#4A2F22' },
  { name: 'Slate & Sand', bg: '#232A31', fg: '#E8DCC6', accent: '#5FB3A8', panel: '#35424F' },
  { name: 'Navy & Coral', bg: '#0F1C2E', fg: '#F3EAD9', accent: '#EF7B5C', panel: '#1D3557' },
  { name: 'Plum & Blush', bg: '#241226', fg: '#F3E2DC', accent: '#E0A1B0', panel: '#4A1F4F' },
  { name: 'Graphite & Amber', bg: '#1C1D20', fg: '#ECECE8', accent: '#F2A93B', panel: '#2C2E33' },
  { name: 'Ink & Ivory', bg: '#111114', fg: '#F4F1EA', accent: '#B9B3A3', panel: '#26262C' },
  { name: 'Burgundy & Rose Gold', bg: '#2A0F17', fg: '#F2E4DC', accent: '#D99A86', panel: '#5A1A2B' },
  { name: 'Teal & Sand', bg: '#0F2A2E', fg: '#ECE2CC', accent: '#E2B45A', panel: '#14505A' },
  { name: 'Olive & Parchment', bg: '#22251A', fg: '#EDE6CF', accent: '#C4A35A', panel: '#3D4326' },
  { name: 'Steel & Ice', bg: '#1A222C', fg: '#E6EDF3', accent: '#7FB4E6', panel: '#2B3B52' },
]
