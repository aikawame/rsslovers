import SupportersSection from '@/components/SupportersSection'
import { Category } from '@/models/Category'
import CategorySection from './_components/CategorySection'

export default function Home() {
  const renderCategorySection = (category: Category) => <CategorySection category={category} key={category.id} />

  return (
    <>
      {Category.all().map(renderCategorySection)}
      <SupportersSection />
    </>
  )
}
