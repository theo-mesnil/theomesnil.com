import styles from './index.module.css'

interface HeadingProps {
  children?: React.ReactNode
  title: React.ReactNode
}

export default function Heading({ children, title }: HeadingProps) {
  return (
    <div className={styles.heading}>
      <h1 className={styles.title}>{title}</h1>
      {children && <p className={styles.intro}>{children}</p>}
    </div>
  )
}
