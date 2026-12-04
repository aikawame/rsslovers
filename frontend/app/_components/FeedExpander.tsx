'use client'

import { type ReactNode, useState } from 'react'
import styles from './FeedExpander.module.scss'

type Props = {
  hasMore: boolean
  children: ReactNode
}

export default function FeedExpander({ hasMore, children }: Props) {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <div className={styles.container} data-expanded={isExpanded}>
      {children}
      {hasMore && !isExpanded && (
        <button
          type="button"
          className={`panel-block is-justify-content-center ${styles.more}`}
          aria-expanded={isExpanded}
          onClick={() => setIsExpanded(true)}
        >
          &#9660;
        </button>
      )}
    </div>
  )
}
