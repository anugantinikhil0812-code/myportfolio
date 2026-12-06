export type Lang = 'en' | 'te' | 'hi'
export const LANGS: Lang[] = ['en', 'te', 'hi']
const D: Record<string, Record<Lang, string>> = {
  about: { en: 'About', te: 'గురించి', hi: 'परिचय' },
  projects: { en: 'Projects', te: 'ప్రాజెక్టులు', hi: 'प्रोजेक्ट्स' },
  stack: { en: 'Stack', te: 'టెక్ స్టాక్', hi: 'टेक स्टैक' },
  journey: { en: 'Journey', te: 'ప్రయాణం', hi: 'यात्रा' },
  contact: { en: 'Contact', te: 'సంప్రదించండి', hi: 'संपर्क' },
  hire: { en: 'Hire me', te: 'నన్ను నియమించుకోండి', hi: 'मुझे हायर करें' },
  hey: { en: 'Hey, I am', te: 'నమస్తే, నేను', hi: 'नमस्ते, मैं हूँ' },
  viewProjects: { en: 'View projects', te: 'ప్రాజెక్టులు చూడండి', hi: 'प्रोजेक्ट देखें' },
  preview: { en: 'Preview resume', te: 'రెజ్యూమె చూడండి', hi: 'रिज़्यूमे देखें' },
  selected: { en: 'Selected work', te: 'ఎంపిక చేసిన పనులు', hi: 'चुनिंदा काम' },
  caseStudy: { en: 'Case study', te: 'కేస్ స్టడీ', hi: 'केस स्टडी' },
  source: { en: 'Source code', te: 'సోర్స్ కోడ్', hi: 'सोर्स कोड' },
  openTo: { en: 'Open to opportunities', te: 'అవకాశాలకు సిద్ధం', hi: 'अवसरों के लिए तैयार' },
  send: { en: 'Send message', te: 'సందేశం పంపండి', hi: 'संदेश भेजें' },
  copyEmail: { en: 'Copy email', te: 'ఈమెయిల్ కాపీ చేయండి', hi: 'ईमेल कॉपी करें' },
}
export const tr = (k: string, l: Lang) => D[k]?.[l] ?? D[k]?.en ?? k
