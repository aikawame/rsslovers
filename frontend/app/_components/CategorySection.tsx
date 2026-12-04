import type { Category } from '@/models/Category'
import type { Site } from '@/models/Site'
import SitePanel from './SitePanel'

type Props = {
  category: Category
}

export default function CategorySection({ category }: Props) {
  const renderSitePanel = (site: Site) => <SitePanel site={site} key={site.id} />

  return (
    <section className="section container mb-0">
      <h2 className="title is-4">{category.name}</h2>
      <div className="columns is-multiline">{category.sites().map(renderSitePanel)}</div>
    </section>
  )
}
