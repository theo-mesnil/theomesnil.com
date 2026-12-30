import ArrowLink from '../ArrowLink'
import styles from './index.module.css'

const socials = [
  { name: 'GitHub', url: 'https://github.com/theo-mesnil' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/theomesnil/' },
  { name: 'Bluesky', url: 'https://bsky.app/profile/theomesnil.bsky.social' },
  { name: 'Dribbble', url: 'https://dribbble.com/theomesnil' },
  { name: 'Twitch', url: 'https://www.twitch.tv/theomtl' },
]

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <h2 className={styles.title}>Follow me</h2>
      <ul className={styles.socials}>
        {socials.map(({ name, url }) => (
          <li key={name}>
            <a className={styles.social} href={url} rel="noopener noreferrer" target="_blank">
              {name}
            </a>
          </li>
        ))}
      </ul>
      <ArrowLink href="/about" isNextLink>
        Learn more about me
      </ArrowLink>
    </footer>
  )
}
