import type { Feed } from '@/models/Feed'
import type { Site } from '@/models/Site'
import FeedBlock from './FeedBlock'
import FeedExpander from './FeedExpander'

const DEFAULT_BLOCK_LENGTH = 2

type Props = {
  site: Site
}

export default function SitePanel({ site }: Props) {
  const feeds: Feed[] = site.feeds()
  const hasMore = feeds.length > DEFAULT_BLOCK_LENGTH

  const renderFeedBlock = (feed: Feed, index: number) => (
    <FeedBlock feed={feed} key={feed.id} isExtra={index >= DEFAULT_BLOCK_LENGTH} />
  )

  return (
    <div className="column is-one-third">
      <section className="panel">
        <h3 className="panel-heading is-size-5 mb-0">{site.name}</h3>
        <FeedExpander hasMore={hasMore}>
          <ul>{feeds.map(renderFeedBlock)}</ul>
        </FeedExpander>
      </section>
    </div>
  )
}
