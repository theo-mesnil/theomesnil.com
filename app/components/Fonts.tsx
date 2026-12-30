import { Instrument_Sans, Unbounded } from 'next/font/google'

export const displayFont = Unbounded({
  display: 'swap',
  subsets: ['latin'],
  variable: '--font-display',
})

export const textFont = Instrument_Sans({
  display: 'swap',
  subsets: ['latin'],
  variable: '--font-text',
})
