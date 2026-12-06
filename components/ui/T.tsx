'use client'
import { tr } from '@/lib/i18n'
import { useApp } from './Providers'
export default function T({ k }: { k: string }) { const { lang } = useApp(); return <>{tr(k, lang)}</> }
