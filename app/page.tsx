import giftData from '@/lib/giftData'
import GiftClient from '@/components/GiftClient'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Happy New Year! 🎆',
  description: 'A special New Year message',
}

export default function Home() {
  return <GiftClient data={giftData} />
}
