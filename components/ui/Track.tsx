'use client'
import { useEffect } from 'react'
import { track } from '@/lib/track'
export default function Track() { useEffect(() => { try { if (sessionStorage.getItem('pf-v')) return; sessionStorage.setItem('pf-v', '1') } catch { return } track('view') }, []); return null }
