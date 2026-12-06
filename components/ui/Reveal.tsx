'use client'
import { motion } from 'framer-motion'
export default function Reveal({ children }: { children: React.ReactNode }) {
  return <motion.div initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: .45, ease: 'easeOut' }}>{children}</motion.div>
}
