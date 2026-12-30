import Image from 'next/image'

import meImage from '../../public/about/me.jpg'
import ArrowLink from '../components/ArrowLink'
import Heading from '../components/Heading'
import Experience from './Experience'
import styles from './page.module.css'

const experiences = [
  {
    company: 'PMU',
    link: 'https://www.pmu.fr',
    startDate: '02/18/2026',
    subJobs: [
      {
        stack: ['React Native', 'Typescript'],
        startDate: '02/18/2026',
        title: 'Lead Front-End Developer',
      },
    ],
  },
  {
    company: 'Welcome to the Jungle',
    endDate: '02/17/2026',
    link: 'https://www.welcometothejungle.com',
    startDate: '05/01/2019',
    subJobs: [
      {
        description: [
          'Tech owner on mission team: lead epics and engage discussions with the PM and designer for all development team associates',
          'Create with pride our design system welcome-ui.com and serve on the welcome-ui committee',
          'Facilitate front chapter meetings',
          'Contribute to continuous integration efforts and facilitate upgrades across common libraries',
        ],
        endDate: '02/17/2026',
        stack: ['ReactJS', 'Typescript', 'Styled component', 'NextJS', 'CircleCI', 'Figma'],
        startDate: '01/01/2021',
        title: 'Senior Front-End Developer',
      },
      {
        endDate: '01/01/2021',
        startDate: '05/01/2019',
        title: 'Confirmed Front-End Developer',
      },
    ],
  },
  {
    company: 'Leboncoin',
    endDate: '04/01/2019',
    link: 'https://www.leboncoin.fr',
    startDate: '08/01/2017',
    subJobs: [
      {
        description: [
          'Transitioned a legacy app to a ReactJS platform on the deposit funnel, the ad page, and a holiday bookings funnel',
          'Proof of concept for a design system',
        ],
        stack: ['ReactJS', 'Redux', 'Styled component', 'Sketch'],
        title: 'Front-End Developer',
      },
    ],
  },
  {
    company: 'Canal+',
    endDate: '07/01/2017',
    link: 'https://www.canalplus.com',
    startDate: '04/01/2013',
    subJobs: [
      {
        description: [
          'Migrated myCanal platform to ReactJS',
          'Created C8 & CSTAR replay platform',
          'Crafted websites for special TV operations',
        ],
        endDate: '07/01/2017',
        stack: ['ReactJS', 'Angular', 'SCSS'],
        startDate: '01/01/2015',
        title: 'Front-End Developer - Interfaces & Experiences',
      },
      {
        endDate: '12/01/2014',
        startDate: '10/01/2013',
        title: 'Web Developer & Designer at Canalplay',
      },
      {
        endDate: '09/01/2014',
        startDate: '04/01/2013',
        title: 'Internship - Assistant Project Manager',
      },
    ],
  },
  {
    company: 'Freelance',
    endDate: '12/01/2014',
    link: 'https://github.com/theo-mesnil',
    startDate: '02/01/2010',
    subJobs: [{ title: 'Web developer and designer' }],
  },
]

export default function About() {
  return (
    <>
      <Heading
        title={
          <>
            Hello, I’m Théo <span className={styles.emoji}>:)</span>
          </>
        }
      >
        I’m a Lead Front-End Developer with more than ten years of experience, based in Paris and
        currently at{' '}
        <a href="https://www.pmu.fr" rel="noopener noreferrer" target="_blank">
          PMU
        </a>
        . Before that I was at{' '}
        <a href="https://www.welcometothejungle.com" rel="noopener noreferrer" target="_blank">
          Welcome to the Jungle
        </a>
        ,{' '}
        <a href="https://www.leboncoin.fr" rel="noopener noreferrer" target="_blank">
          Leboncoin
        </a>{' '}
        and{' '}
        <a href="https://www.canalplus.com/" rel="noopener noreferrer" target="_blank">
          Canal+
        </a>
        .
      </Heading>
      <section className={styles.life}>
        <div className={styles.meImage}>
          <Image alt="Théo Mesnil" fill placeholder="blur" src={meImage} />
        </div>
        <div>
          <p className={styles.story}>
            I grew up in Guadeloupe 🏝, studied there for two years, then for three more in Montréal.
            I moved to Paris for my final internship and stayed.
          </p>
          <p className={styles.games}>
            When I’m not making interfaces I play Age of Empires, Stardew Valley and Microsoft
            Flight Simulator.
          </p>
          <ArrowLink href="/theo-mesnil-resume.pdf">Check my resume</ArrowLink>
        </div>
      </section>
      <section className={styles.experiences}>
        <h2 className={styles.title}>Experience</h2>
        <div className={styles.jobs}>
          {experiences.map(experience => (
            <Experience {...experience} key={`experience_${experience.company}`} />
          ))}
        </div>
      </section>
    </>
  )
}
