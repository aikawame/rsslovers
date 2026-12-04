import type { Metadata } from 'next'
import styles from './Hero.module.scss'

type Props = {
  title: Metadata['title']
}

function resolveTitle(title: Metadata['title']): string {
  if (typeof title === 'string') {
    return title
  }
  if (title && typeof title === 'object') {
    if ('absolute' in title && title.absolute) return title.absolute
    if ('default' in title) return title.default
  }

  return ''
}

export default function Hero({ title }: Props) {
  const displayTitle = resolveTitle(title)

  return (
    <div className={`hero is-primary ${styles.gradient}`}>
      <div className="hero-body has-text-centered">
        <h1 className="title has-text-weight-normal">{displayTitle}</h1>
      </div>
    </div>
  )
}
