import { getCategories } from "@/data/blog-posts"
import CategoryPageClient from "./CategoryPageClient"

export function generateStaticParams() {
  const categories = getCategories()
  return categories.map((category) => ({
    categoria: category.toLowerCase(),
  }))
}

export default function CategoryPage({ params }: { params: { categoria: string } }) {
  return <CategoryPageClient params={params} />
}
