import { Anybody, Instrument_Sans } from 'next/font/google'

export const displayFont = Anybody({
  axes: ['wdth'],
  display: 'swap',
  subsets: ['latin'],
  variable: '--font-display',
})

export const textFont = Instrument_Sans({
  display: 'swap',
  subsets: ['latin'],
  variable: '--font-text',
})
