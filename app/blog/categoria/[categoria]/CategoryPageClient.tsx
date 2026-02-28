"use client"
import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, ChevronRight, Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import WhatsAppButton from "@/components/whatsapp-button"
import { getCategories, getPostsByCategory } from "@/data/blog-posts"

export default function CategoryPageClient({ params }: { params: { categoria: string } }) {
    const decodedCategory = decodeURIComponent(params.categoria)
    const [searchQuery, setSearchQuery] = useState("")

    const categories = getCategories()
    const categoryPosts = getPostsByCategory(decodedCategory)

    const filteredPosts = searchQuery
        ? categoryPosts.filter(
            (post) =>
                post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                post.content.toLowerCase().includes(searchQuery.toLowerCase()),
        )
        : categoryPosts

    const [currentPage, setCurrentPage] = useState(1)
    const postsPerPage = 6

    const totalPages = Math.ceil(filteredPosts.length / postsPerPage)

    const indexOfLastPost = currentPage * postsPerPage
    const indexOfFirstPost = indexOfLastPost - postsPerPage
    const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost)

    const handlePageChange = (pageNumber: number) => {
        setCurrentPage(pageNumber)
        window.scrollTo({ top: document.getElementById("category-posts")?.offsetTop || 0, behavior: "smooth" })
    }

    useEffect(() => {
        setCurrentPage(1)
    }, [searchQuery])

    const capitalizedCategory = decodedCategory.charAt(0).toUpperCase() + decodedCategory.slice(1)

    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">
                {/* Hero Section */}
                <section className="relative bg-gray-900 py-24 md:py-32">
                    <div className="absolute inset-0 z-0">
                        <Image
                            src="/placeholder.svg?height=600&width=1920"
                            alt={`${capitalizedCategory} background`}
                            fill
                            className="object-cover opacity-30"
                        />
                    </div>
                    <div className="container relative z-10 mx-auto px-4 text-center sm:px-6 lg:px-8">
                        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
                            {capitalizedCategory}
                        </h1>
                        <p className="mx-auto mt-6 max-w-2xl text-xl text-gray-300">
                            Artículos sobre {decodedCategory.toLowerCase()}
                        </p>
                    </div>
                </section>

                {/* Search and Categories */}
                <section className="bg-white py-8 shadow-sm">
                    <div className="container mx-auto px-4">
                        <div className="flex flex-col space-y-4 md:flex-row md:items-center md:justify-between md:space-y-0">
                            <div className="relative w-full md:w-1/3">
                                <Input
                                    type="text"
                                    placeholder="Buscar artículos..."
                                    className="pl-10 pr-4 py-2 border-gray-300 rounded-md focus:ring-yellow-500 focus:border-yellow-500"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                            </div>

                            <div className="flex flex-wrap gap-2 justify-center">
                                <span className="text-gray-700 mr-2">Categorías:</span>
                                <div className="flex flex-wrap gap-2">
                                    {categories.map((category, index) => (
                                        <Link
                                            key={index}
                                            href={`/blog/categoria/${category.toLowerCase()}`}
                                            className={`px-3 py-1 rounded-full transition-colors ${category.toLowerCase() === decodedCategory.toLowerCase()
                                                    ? "bg-yellow-500 text-black font-medium"
                                                    : "bg-gray-100 hover:bg-yellow-100 text-gray-700 hover:text-yellow-700"
                                                }`}
                                        >
                                            {category}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Posts Section */}
                <section id="category-posts" className="py-16">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold mb-8">
                            {currentPosts.length > 0
                                ? `Artículos de ${capitalizedCategory}`
                                : `No se encontraron artículos para ${capitalizedCategory}`}
                        </h2>

                        {currentPosts.length > 0 ? (
                            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                                {currentPosts.map((post) => (
                                    <div
                                        key={post.id}
                                        className="overflow-hidden rounded-lg bg-white shadow-md transition-all hover:shadow-lg"
                                    >
                                        <Link href={`/blog/${post.slug}`}>
                                            <div className="relative h-48 w-full">
                                                <Image src={post.image || "/placeholder.svg"} alt={post.title} fill className="object-cover" />
                                                <div className="absolute top-4 left-4 rounded-full bg-yellow-500 px-3 py-1 text-xs font-medium text-black">
                                                    {post.category}
                                                </div>
                                            </div>
                                        </Link>
                                        <div className="p-6">
                                            <div className="flex items-center text-sm text-gray-500 mb-2">
                                                <span>{post.date}</span>
                                            </div>
                                            <Link href={`/blog/${post.slug}`}>
                                                <h3 className="text-xl font-bold hover:text-yellow-600 transition-colors">{post.title}</h3>
                                            </Link>
                                            <p className="mt-2 text-gray-600 line-clamp-2">{post.excerpt}</p>
                                            <Link
                                                href={`/blog/${post.slug}`}
                                                className="mt-4 inline-flex items-center text-yellow-600 hover:text-yellow-700"
                                            >
                                                Leer más
                                                <svg className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                                                    />
                                                </svg>
                                            </Link>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-12">
                                <p className="text-gray-600 mb-6">No se encontraron artículos que coincidan con tu búsqueda.</p>
                                <Link href="/blog">
                                    <Button className="bg-yellow-500 hover:bg-yellow-600 text-black">Ver todos los artículos</Button>
                                </Link>
                            </div>
                        )}

                        {/* Pagination */}
                        {totalPages > 1 && (
                            <div className="mt-12 flex justify-center">
                                <nav className="flex items-center space-x-2">
                                    <Button
                                        variant="outline"
                                        size="icon"
                                        onClick={() => handlePageChange(currentPage - 1)}
                                        disabled={currentPage === 1}
                                        className="h-8 w-8 rounded-full p-0"
                                    >
                                        <ChevronLeft className="h-4 w-4" />
                                        <span className="sr-only">Anterior</span>
                                    </Button>

                                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                                        <Button
                                            key={page}
                                            variant={page === currentPage ? "default" : "outline"}
                                            size="icon"
                                            onClick={() => handlePageChange(page)}
                                            className={`h-8 w-8 rounded-full p-0 ${page === currentPage ? "bg-yellow-500 hover:bg-yellow-600 text-black" : ""
                                                }`}
                                        >
                                            <span>{page}</span>
                                        </Button>
                                    ))}

                                    <Button
                                        variant="outline"
                                        size="icon"
                                        onClick={() => handlePageChange(currentPage + 1)}
                                        disabled={currentPage === totalPages}
                                        className="h-8 w-8 rounded-full p-0"
                                    >
                                        <ChevronRight className="h-4 w-4" />
                                        <span className="sr-only">Siguiente</span>
                                    </Button>
                                </nav>
                            </div>
                        )}

                        {/* Información de paginación */}
                        {totalPages > 1 && (
                            <p className="text-center text-sm text-gray-500 mt-2">
                                Página {currentPage} de {totalPages} • Mostrando {currentPosts.length} de {filteredPosts.length}{" "}
                                artículos
                            </p>
                        )}
                    </div>
                </section>
            </main>
            <Footer />
            <WhatsAppButton />
        </div>
    )
}
