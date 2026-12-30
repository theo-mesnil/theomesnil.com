import { StaticImageData } from 'next/image'

import airport from '../public/projects/fly-together/airport.webp'
import events from '../public/projects/fly-together/events.webp'
import flight from '../public/projects/fly-together/flight.webp'
import map from '../public/projects/fly-together/map.webp'
import night from '../public/projects/fly-together/night.webp'
import home from '../public/projects/what-to-watch/home.webp'
import lists from '../public/projects/what-to-watch/lists.webp'
import search from '../public/projects/what-to-watch/search.webp'
import series from '../public/projects/what-to-watch/series.webp'
import tonight from '../public/projects/what-to-watch/tonight.webp'

export type ProjectLink = {
  label: string
  type: 'appStore' | 'article' | 'github' | 'googlePlay' | 'website'
  url: string
}

export type ProjectType = {
  body: string[]
  colors: { accent?: string; background: string; ink: string }
  facts: { label: string; value: string }[]
  fit: { narrow: Fit; wide: Fit }
  id: string
  lead: string
  links: ProjectLink[]
  name: string
  screens?: { alt: string; caption: string; image: StaticImageData }[]
  words?: string[]
}

/**
 * How a project name fills its line: `stretch` is the width of the letters (50 to 150),
 * `ratio` is the width of the name divided by its font size at that stretch.
 */
type Fit = { ratio: number; stretch: number }

export const projects: ProjectType[] = [
  {
    body: [
      'Flight simmers share the same sky on two online networks. FlyTogether shows both, live. Tap a plane for its route, altitude and time to landing. Tap an airport to know which controller to call. Then plan your evening around the next event.',
      'It is one codebase in Expo and React Native. The Home Screen widgets and the Lock Screen tracking are written in Swift, and the layout adapts to iPad and foldable phones.',
    ],
    colors: { background: '#1b45e0', ink: '#ffffff' },
    facts: [
      { label: 'What', value: 'Personal project, iOS and Android' },
      { label: 'Released', value: '2026' },
      { label: 'Stack', value: 'Expo, React Native, TypeScript, Reanimated, Swift' },
    ],
    fit: { narrow: { ratio: 3.323, stretch: 50 }, wide: { ratio: 5.445, stretch: 80 } },
    id: 'flytogether',
    lead: 'Every virtual pilot and controller online right now, on one map.',
    links: [
      {
        label: 'App Store',
        type: 'appStore',
        url: 'https://apps.apple.com/us/app/flytogether-ivao-companion/id6761731133',
      },
      {
        label: 'Google Play',
        type: 'googlePlay',
        url: 'https://play.google.com/store/apps/details?id=com.theomesnil.FlyTogether',
      },
    ],
    name: 'FlyTogether',
    screens: [
      { alt: 'Map of France with live planes', caption: 'Live map', image: map },
      { alt: 'Details of a flight in progress', caption: 'Follow a flight', image: flight },
      { alt: 'Controllers online in Frankfurt', caption: 'Who to call', image: airport },
      { alt: 'Timeline of the events of the day', caption: 'Events', image: events },
      { alt: 'The live map in dark mode', caption: 'Night flights', image: night },
    ],
  },
  {
    body: [
      'Say how you feel, how much time you have, who is on the sofa and which services you pay for. The app suggests one title at a time until one tempts you.',
      'Around that: search by mood, watchlists and ratings synced with TMDb, upcoming episodes, and Home Screen widgets.',
    ],
    colors: { accent: '#ffdc1e', background: '#0b0b0d', ink: '#ffffff' },
    facts: [
      { label: 'What', value: 'Personal project, iOS and Android' },
      { label: 'Languages', value: 'English, French, German, Italian, Portuguese, Spanish' },
      { label: 'Stack', value: 'Expo, React Native, TypeScript, TanStack Query, Tailwind CSS' },
    ],
    fit: { narrow: { ratio: 3.938, stretch: 50 }, wide: { ratio: 5.545, stretch: 70 } },
    id: 'whattowatch',
    lead: 'Tonight’s movie or series in four questions, and where to stream it.',
    links: [
      {
        label: 'App Store',
        type: 'appStore',
        url: 'https://apps.apple.com/us/app/whattowatch-votre-guide-ultime/id6761733801',
      },
      {
        label: 'Google Play',
        type: 'googlePlay',
        url: 'https://play.google.com/store/apps/details?id=com.theomesnil.WhatToWatch',
      },
    ],
    name: 'WhatToWatch',
    screens: [
      { alt: 'Discover screen with a featured movie', caption: 'Discover', image: home },
      { alt: 'A movie suggested for tonight', caption: 'Tonight’s pick', image: tonight },
      { alt: 'Page of the series Severance', caption: 'Where to stream', image: series },
      { alt: 'Search screen with moods', caption: 'Search by mood', image: search },
      { alt: 'Watchlist, ratings and favorites', caption: 'My lists', image: lists },
    ],
  },
  {
    body: [
      'I joined PMU in February 2026 as Lead Front-End Developer. I work on PMU PLAY, its mobile app, in React Native and TypeScript.',
    ],
    colors: { background: '#00573c', ink: '#ffffff' },
    facts: [
      { label: 'What', value: 'Lead Front-End Developer' },
      { label: 'Since', value: 'February 2026' },
      { label: 'Stack', value: 'React Native, TypeScript' },
    ],
    fit: { narrow: { ratio: 2.944, stretch: 125 }, wide: { ratio: 3.517, stretch: 150 } },
    id: 'pmu',
    lead: 'Horse racing, sports betting and poker, together in one app.',
    links: [
      { label: 'App Store', type: 'appStore', url: 'https://apps.apple.com/FR/app/id369344998' },
    ],
    name: 'PMU',
  },
  {
    body: [
      'In 2019, Welcome to the Jungle had two products sharing a few components and a third one on the way. That is when we started building our own design system.',
      'I helped create it and served on its committee until I left in 2026. It is open source, so any team can start from it and change the theme.',
    ],
    colors: { background: '#ffcd00', ink: '#0a1a1f' },
    facts: [
      { label: 'What', value: 'Co-creator, at Welcome to the Jungle' },
      { label: 'GitHub', value: 'About 650 stars' },
      { label: 'npm', value: '390 versions published since 2019' },
      { label: 'Stack', value: 'React, TypeScript, Tailwind CSS, Ariakit' },
    ],
    fit: { narrow: { ratio: 3.197, stretch: 50 }, wide: { ratio: 5.155, stretch: 80 } },
    id: 'welcome-ui',
    lead: 'The open-source design system behind Welcome to the Jungle.',
    links: [
      { label: 'Website', type: 'website', url: 'https://www.welcome-ui.com' },
      { label: 'GitHub', type: 'github', url: 'https://github.com/WTTJ/welcome-ui' },
      {
        label: 'How we built it',
        type: 'article',
        url: 'https://medium.com/wttj-tech/how-we-implemented-our-open-source-design-system-8811799dee05',
      },
    ],
    name: 'Welcome UI',
    words: [
      'Accordion',
      'Alert',
      'Avatar',
      'Badge',
      'Breadcrumb',
      'Button',
      'Card',
      'Checkbox',
      'DatePicker',
      'Drawer',
      'DropdownMenu',
      'Field',
      'FileDrop',
      'Hint',
      'Icon',
      'InputText',
      'Link',
      'Loader',
      'Modal',
      'Pagination',
      'Popover',
      'Radio',
      'Search',
      'Select',
      'Slider',
      'Stepper',
      'Swiper',
      'Table',
      'Tabs',
      'Tag',
      'Textarea',
      'TimePicker',
      'Toast',
      'Toggle',
      'Tooltip',
    ],
  },
]
