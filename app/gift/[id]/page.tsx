import { redirect } from 'next/navigation'
import type { Metadata } from 'next'

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Happy New Year! 🎆',
    description: 'A special New Year message',
  }
}

export default function GiftPage() {
  redirect('/')
}
