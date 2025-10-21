"use client"

import { useState, useMemo } from "react"
import Image from "next/image"
import Link from "next/link"
import { Search, Calendar, User, ArrowRight, Filter } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import WhatsAppButton from "@/components/whatsapp-button"
import InstagramButton from "@/components/instagram-button"
import Pagination from "@/components/pagination"
import { PageHero } from "@/components/page-hero"
import { blogPosts, getCategories, searchPosts } from "@/data/blog-posts"

const POSTS_PER_PAGE = 6

export default function BlogPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [currentPage, setCurrentPage] = useState(1)

  const categories = getCategories()

  // Filter and search posts
  const filteredPosts = useMemo(() => {
    let posts = blogPosts

    // Filter by category
    if (selectedCategory !== "all") {
      posts = posts.filter((post) => post.category === selectedCategory)
    }

    // Search posts
    if (searchTerm) {
      posts = searchPosts(searchTerm)
    }

    return posts
  }, [searchTerm, selectedCategory])

  // Paginate posts
  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE)
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE
  const paginatedPosts = filteredPosts.slice(startIndex, startIndex + POSTS_PER_PAGE)

  // Reset page when filters change
  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category)
    setCurrentPage(1)
  }

  const handleSearchChange = (term: string) => {
    setSearchTerm(term)
    setCurrentPage(1)
  }

  const featuredPost = blogPosts.find((post) => post.featured) || blogPosts[0]

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <PageHero 
          title="Blog de Construcción"
          subtitle="Descubre consejos, tendencias y novedades del mundo de la construcción y carpintería"
          image="/placeholder.svg?height=800&width=1920"
        />

        {/* Featured Post */}
        {featuredPost && (
          <section className="py-20 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-12">
                <h2 className="text-4xl font-bold text-gray-900">Artículo Destacado</h2>
              </div>
              <Card className="overflow-hidden border-none shadow-2xl hover:shadow-3xl transition-shadow">
                <div className="md:flex">
                  <div className="md:w-1/2">
                    <div className="relative aspect-[16/9] md:aspect-auto md:h-full">
                      <Image
                        src={featuredPost.image || "/placeholder.svg"}
                        alt={featuredPost.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <div className="p-8 md:w-1/2">
                    <Badge className="mb-4">{featuredPost.category}</Badge>
                    <h3 className="mb-4 text-2xl font-bold text-gray-900 md:text-3xl">{featuredPost.title}</h3>
                    <p className="mb-6 text-gray-600">{featuredPost.excerpt}</p>
                    <div className="mb-6 flex items-center text-sm text-gray-500">
                      <Calendar className="mr-2 h-4 w-4" />
                      <span className="mr-4">{featuredPost.date}</span>
                      <User className="mr-2 h-4 w-4" />
                      <span>{featuredPost.author}</span>
                    </div>
                    <Link href={`/blog/${featuredPost.slug}`}>
                      <Button size="lg">
                        Leer más
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            </div>
          </section>
        )}

        {/* Search and Filter */}
        <section className="bg-gray-50 py-8">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex flex-1 items-center gap-4">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <Input
                    placeholder="Buscar artículos..."
                    value={searchTerm}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={selectedCategory} onValueChange={handleCategoryChange}>
                  <SelectTrigger className="w-48">
                    <Filter className="mr-2 h-4 w-4" />
                    <SelectValue placeholder="Categoría" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todas las categorías</SelectItem>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="text-sm text-gray-600">
                {filteredPosts.length} artículo{filteredPosts.length !== 1 ? "s" : ""} encontrado
                {filteredPosts.length !== 1 ? "s" : ""}
              </div>
            </div>
          </div>
        </section>

        {/* Blog Posts Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            {paginatedPosts.length > 0 ? (
              <>
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                  {paginatedPosts.map((post) => (
                    <Card key={post.id} className="group overflow-hidden transition-all hover:shadow-lg">
                      <div className="relative aspect-[16/9] overflow-hidden">
                        <Image
                          src={post.image || "/placeholder.svg"}
                          alt={post.title}
                          fill
                          className="object-cover transition-transform group-hover:scale-105"
                        />
                      </div>
                      <CardContent className="p-6">
                        <Badge className="mb-3">{post.category}</Badge>
                        <h3 className="mb-3 text-xl font-bold text-gray-900 group-hover:text-primary transition-colors">
                          {post.title}
                        </h3>
                        <p className="mb-4 text-gray-600 line-clamp-3">{post.excerpt}</p>
                        <div className="mb-4 flex items-center text-sm text-gray-500">
                          <Calendar className="mr-2 h-4 w-4" />
                          <span className="mr-4">{post.date}</span>
                          <User className="mr-2 h-4 w-4" />
                          <span>{post.author}</span>
                        </div>
                        <Link href={`/blog/${post.slug}`}>
                          <Button
                            variant="outline"
                            className="w-full group-hover:bg-primary group-hover:text-white transition-colors bg-transparent"
                          >
                            Leer más
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Button>
                        </Link>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="mt-12 flex justify-center">
                    <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-12">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">No se encontraron artículos</h3>
                <p className="text-gray-600 mb-8">
                  No hay artículos que coincidan con tu búsqueda. Intenta con otros términos.
                </p>
                <Button
                  onClick={() => {
                    setSearchTerm("")
                    setSelectedCategory("all")
                    setCurrentPage(1)
                  }}
                >
                  Limpiar filtros
                </Button>
              </div>
            )}
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="bg-primary py-16 text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4">Mantente actualizado</h2>
              <p className="text-xl mb-8 max-w-2xl mx-auto">
                Suscríbete a nuestro newsletter para recibir los últimos artículos y consejos de construcción
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <Input type="email" placeholder="Tu email" className="flex-1 bg-white text-gray-900" />
                <Button className="bg-white text-primary hover:bg-gray-100">Suscribirse</Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
      <InstagramButton />
    </div>
  )
}
