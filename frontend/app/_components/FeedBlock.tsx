import Link from 'next/link'
import type { Feed } from '@/models/Feed'

type Props = {
  feed: Feed
  isExtra?: boolean
}

export default function FeedBlock({ feed, isExtra = false }: Props) {
  const feedUrl = `${process.env.NEXT_PUBLIC_ASSETS_URL}/rss/rdf/${feed.site().label}/${feed.label}.rdf`

  return (
    <li className={`panel-block p-0 ${isExtra ? 'is-extra-feed' : undefined}`}>
      <Link href={feedUrl} className="is-flex is-flex-grow-1 p-3">
        {feed.name}
      </Link>
    </li>
  )
}
