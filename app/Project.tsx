import Image from 'next/image'
import { CSSProperties } from 'react'
import { RiArticleFill, RiEarthFill } from 'react-icons/ri'
import { SiApple, SiGithub, SiGoogleplay } from 'react-icons/si'

import { Button } from './components/Button'
import styles from './Project.module.css'
import { ProjectLink, ProjectType } from './projects'

const icons: Record<ProjectLink['type'], React.ComponentProps<typeof Button>['icon']> = {
  appStore: SiApple,
  article: RiArticleFill,
  github: SiGithub,
  googlePlay: SiGoogleplay,
  website: RiEarthFill,
}

export default function Project({
  body,
  colors,
  facts,
  fit,
  id,
  lead,
  links,
  name,
  screens,
  words,
}: ProjectType) {
  const variables = {
    '--accent': colors.accent || colors.ink,
    '--background': colors.background,
    '--ink': colors.ink,
    '--ratio-narrow': fit.narrow.ratio,
    '--ratio-wide': fit.wide.ratio,
    '--stretch-narrow': `${fit.narrow.stretch}%`,
    '--stretch-wide': `${fit.wide.stretch}%`,
  } as CSSProperties

  return (
    <article className={styles.project} id={id} style={variables}>
      <div className={styles.nameLine}>
        <h2 className={styles.name}>{name}</h2>
      </div>

      <div className={styles.story}>
        <p className={styles.lead}>{lead}</p>
        <div className={styles.details}>
          {body.map(paragraph => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <dl className={styles.facts}>
            {facts.map(({ label, value }) => (
              <div className={styles.fact} key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <div className={styles.links}>
            {links.map(({ label, type, url }) => (
              <Button aria-label={`${name}, ${label}`} href={url} icon={icons[type]} key={url}>
                {label}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {screens && (
        <ul aria-label={`${name} screens`} className={styles.screens} tabIndex={0}>
          {screens.map(({ alt, caption, image }) => (
            <li key={caption}>
              <Image alt={alt} className={styles.screen} src={image} />
              <span className={styles.caption}>{caption}</span>
            </li>
          ))}
        </ul>
      )}

      {words && (
        <ul aria-label={`${name} components`} className={styles.words}>
          {words.map(word => (
            <li key={word}>{word}</li>
          ))}
        </ul>
      )}
    </article>
  )
}
