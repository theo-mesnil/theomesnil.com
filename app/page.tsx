import ArrowLink from './components/ArrowLink'
import Heading from './components/Heading'
import styles from './page.module.css'
import Project from './Project'
import { projects } from './projects'

const previously = [
  {
    company: 'Welcome to the Jungle',
    dates: '2019 – 2026',
    work: 'Senior Front-End Developer. Tech owner of a product team, and the design system above.',
  },
  {
    company: 'Leboncoin',
    dates: '2017 – 2019',
    work: 'Moved the ad page, the ad deposit funnel and holiday bookings from a legacy app to React.',
  },
  {
    company: 'Canal+',
    dates: '2013 – 2017',
    work: 'Migrated myCanal to React and created the C8 and CSTAR replay platform.',
  },
]

export default function Home() {
  return (
    <>
      <Heading
        title={
          <>
            Lead <span className={styles.nowrap}>front-end</span> developer in Paris who likes
            interfaces 🌞
          </>
        }
      >
        I’m Théo. For more than ten years I’ve been building web and mobile interfaces with React,
        React Native and TypeScript, at work and on my own time. Here is what I’ve made.
      </Heading>
      {projects.map(project => (
        <Project {...project} key={project.id} />
      ))}
      <section className={styles.previously}>
        <h2 className={styles.title}>Before that</h2>
        <ul>
          {previously.map(({ company, dates, work }) => (
            <li className={styles.job} key={company}>
              <h3 className={styles.company}>{company}</h3>
              <p className={styles.dates}>{dates}</p>
              <p className={styles.work}>{work}</p>
            </li>
          ))}
        </ul>
        <ArrowLink href="/about" isNextLink>
          The full story
        </ArrowLink>
      </section>
    </>
  )
}
