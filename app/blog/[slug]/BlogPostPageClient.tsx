"use client"

import Image from "next/image"
import Link from "next/link"
import { Calendar, ArrowLeft, Facebook, Twitter, Linkedin, Mail, ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import WhatsAppButton from "@/components/whatsapp-button"
import { blogPosts, getPostBySlug, getRelatedPosts, getRecentPosts } from "@/data/blog-posts"

export default function BlogPostPageClient({ params }: { params: { slug: string } }) {
    const post = getPostBySlug(params.slug)

    if (!post) {
        return (
            <div className="flex min-h-screen flex-col">
                <Navbar />
                <main className="flex-1">
                    <div className="container mx-auto px-4 py-16 text-center">
                        <h1 className="text-3xl font-bold">Artículo no encontrado</h1>
                        <p className="mt-4 text-gray-600">El artículo que estás buscando no existe o ha sido eliminado.</p>
                        <Link href="/blog" className="mt-8 inline-block">
                            <Button className="bg-yellow-500 hover:bg-yellow-600 text-black">
                                <ArrowLeft className="mr-2 h-4 w-4" />
                                Volver al Blog
                            </Button>
                        </Link>
                    </div>
                </main>
                <Footer />
                <WhatsAppButton />
            </div>
        )
    }

    const relatedPosts = getRelatedPosts(post)
    const recentPosts = getRecentPosts(post.id, 2)

    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">
                {/* Hero Section */}
                <section className="relative">
                    <div className="absolute inset-0 z-0">
                        <Image
                            src={post.image || "/placeholder.svg"}
                            alt={post.title}
                            fill
                            className="object-cover brightness-50"
                        />
                    </div>
                    <div className="container relative z-10 mx-auto px-4 py-32 sm:px-6 lg:flex lg:h-[500px] lg:items-center lg:px-8">
                        <div className="max-w-3xl">
                            <div className="mb-4 inline-block rounded-full bg-yellow-500 px-3 py-1 text-sm font-medium text-black">
                                {post.category}
                            </div>
                            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
                                {post.title}
                            </h1>
                            <div className="mt-6 flex items-center text-gray-300">
                                <div className="relative h-10 w-10 overflow-hidden rounded-full">
                                    <Image src={post.authorImage || "/placeholder.svg"} alt={post.author} fill className="object-cover" />
                                </div>
                                <div className="ml-3">
                                    <p className="text-sm font-medium">{post.author}</p>
                                    <p className="text-xs">{post.authorRole}</p>
                                </div>
                                <span className="mx-3">•</span>
                                <Calendar className="mr-1 h-5 w-5" />
                                <span>{post.date}</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Breadcrumb */}
                <section className="bg-gray-100 py-4">
                    <div className="container mx-auto px-4">
                        <div className="flex items-center text-sm">
                            <Link href="/" className="text-gray-600 hover:text-gray-900">
                                Inicio
                            </Link>
                            <span className="mx-2 text-gray-400">/</span>
                            <Link href="/blog" className="text-gray-600 hover:text-gray-900">
                                Blog
                            </Link>
                            <span className="mx-2 text-gray-400">/</span>
                            <span className="text-gray-900 font-medium">{post.title}</span>
                        </div>
                    </div>
                </section>

                {/* Article Content */}
                <section className="py-16">
                    <div className="container mx-auto px-4">
                        <div className="grid gap-12 lg:grid-cols-3">
                            {/* Main Content */}
                            <div className="lg:col-span-2">
                                <div className="prose prose-lg max-w-none">
                                    {post.content.split("\n\n").map((paragraph, index) => (
                                        <p key={index}>{paragraph}</p>
                                    ))}
                                </div>

                                {/* Share */}
                                <div className="mt-8 border-t border-b border-gray-200 py-6">
                                    <p className="font-medium">Compartir este artículo:</p>
                                    <div className="mt-2 flex space-x-4">
                                        <a href="#" className="text-gray-500 hover:text-blue-600">
                                            <Facebook className="h-5 w-5" />
                                            <span className="sr-only">Facebook</span>
                                        </a>
                                        <a href="#" className="text-gray-500 hover:text-blue-400">
                                            <Twitter className="h-5 w-5" />
                                            <span className="sr-only">Twitter</span>
                                        </a>
                                        <a href="#" className="text-gray-500 hover:text-blue-700">
                                            <Linkedin className="h-5 w-5" />
                                            <span className="sr-only">LinkedIn</span>
                                        </a>
                                        <a href="#" className="text-gray-500 hover:text-red-500">
                                            <Mail className="h-5 w-5" />
                                            <span className="sr-only">Email</span>
                                        </a>
                                    </div>
                                </div>

                                {/* Author Bio */}
                                <div className="mt-8 rounded-lg bg-gray-50 p-6">
                                    <div className="flex items-center">
                                        <div className="relative h-16 w-16 overflow-hidden rounded-full">
                                            <Image
                                                src={post.authorImage || "/placeholder.svg"}
                                                alt={post.author}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                        <div className="ml-4">
                                            <h3 className="text-lg font-bold">{post.author}</h3>
                                            <p className="text-gray-600">{post.authorRole}</p>
                                        </div>
                                    </div>
                                    <p className="mt-4 text-gray-600">
                                        Profesional con amplia experiencia en el sector de la construcción, especializado en{" "}
                                        {post.category.toLowerCase()}. Contribuye regularmente con artículos sobre las últimas tendencias y
                                        mejores prácticas en la industria.
                                    </p>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div>
                                {/* Categories */}
                                <div className="rounded-lg bg-gray-50 p-6 shadow-md">
                                    <h3 className="text-xl font-bold">Categorías</h3>
                                    <ul className="mt-4 space-y-2">
                                        <li>
                                            <Link
                                                href={`/blog/categoria/${post.category.toLowerCase()}`}
                                                className="flex items-center text-gray-700 hover:text-yellow-600"
                                            >
                                                <span className="mr-2 h-2 w-2 rounded-full bg-yellow-500"></span>
                                                {post.category}
                                            </Link>
                                        </li>
                                        {post.tags &&
                                            post.tags.map((tag, index) => (
                                                <li key={index}>
                                                    <Link
                                                        href={`/blog/categoria/${tag.toLowerCase()}`}
                                                        className="flex items-center text-gray-700 hover:text-yellow-600"
                                                    >
                                                        <span className="mr-2 h-2 w-2 rounded-full bg-yellow-500"></span>
                                                        {tag}
                                                    </Link>
                                                </li>
                                            ))}
                                    </ul>
                                </div>

                                {/* Recent Posts */}
                                <div className="mt-6 rounded-lg bg-gray-50 p-6 shadow-md">
                                    <h3 className="text-xl font-bold">Artículos Recientes</h3>
                                    <ul className="mt-4 space-y-4">
                                        {recentPosts.map((recentPost) => (
                                            <li key={recentPost.id} className="flex items-start">
                                                <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-md">
                                                    <Image
                                                        src={recentPost.image || "/placeholder.svg"}
                                                        alt={recentPost.title}
                                                        fill
                                                        className="object-cover"
                                                    />
                                                </div>
                                                <div className="ml-4">
                                                    <Link href={`/blog/${recentPost.slug}`} className="font-medium hover:text-yellow-600">
                                                        {recentPost.title}
                                                    </Link>
                                                    <p className="mt-1 text-xs text-gray-500">{recentPost.date}</p>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Related Posts */}
                <section className="bg-gray-50 py-16">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold">Artículos Relacionados</h2>

                        <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                            {relatedPosts.map((relatedPost) => (
                                <div
                                    key={relatedPost.id}
                                    className="overflow-hidden rounded-lg bg-white shadow-md transition-all hover:shadow-lg"
                                >
                                    <Link href={`/blog/${relatedPost.slug}`}>
                                        <div className="relative h-48 w-full">
                                            <Image
                                                src={relatedPost.image || "/placeholder.svg"}
                                                alt={relatedPost.title}
                                                fill
                                                className="object-cover"
                                            />
                                            <div className="absolute top-4 left-4 rounded-full bg-yellow-500 px-3 py-1 text-xs font-medium text-black">
                                                {relatedPost.category}
                                            </div>
                                        </div>
                                    </Link>
                                    <div className="p-6">
                                        <div className="flex items-center text-sm text-gray-500 mb-2">
                                            <Calendar className="mr-1 h-4 w-4" />
                                            <span>{relatedPost.date}</span>
                                        </div>
                                        <Link href={`/blog/${relatedPost.slug}`}>
                                            <h3 className="text-xl font-bold hover:text-yellow-600 transition-colors">{relatedPost.title}</h3>
                                        </Link>
                                        <p className="mt-2 text-gray-600 line-clamp-2">{relatedPost.excerpt}</p>
                                        <Link
                                            href={`/blog/${relatedPost.slug}`}
                                            className="mt-4 inline-flex items-center text-yellow-600 hover:text-yellow-700"
                                        >
                                            Leer más
                                            <ArrowRight className="ml-1 h-4 w-4" />
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-12 text-center">
                            <Link href="/blog">
                                <Button variant="outline" className="border-yellow-500 text-yellow-600 hover:bg-yellow-50">
                                    Ver Todos los Artículos
                                </Button>
                            </Link>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
            <WhatsAppButton />
        </div>
    )
}
