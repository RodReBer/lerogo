"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Instagram } from "lucide-react"

// Datos de ejemplo para simular un feed de Instagram
const mockInstagramPosts = [
  {
    id: "1",
    imageUrl: "/placeholder.svg?height=300&width=300",
    caption: "Proyecto de carpintería personalizada terminado. #Carpintería #DiseñoInterior",
    likes: 45,
    comments: 5,
    url: "https://instagram.com",
  },
  {
    id: "2",
    imageUrl: "/placeholder.svg?height=300&width=300",
    caption: "Construcción de local comercial en progreso. #Construcción #LocalComercial",
    likes: 38,
    comments: 3,
    url: "https://instagram.com",
  },
  {
    id: "3",
    imageUrl: "/placeholder.svg?height=300&width=300",
    caption: "Muebles a medida para oficina moderna. #MueblesAMedida #DiseñoOficina",
    likes: 62,
    comments: 7,
    url: "https://instagram.com",
  },
  {
    id: "4",
    imageUrl: "/placeholder.svg?height=300&width=300",
    caption: "Proyecto residencial con Steel Framing. #SteelFraming #Innovación",
    likes: 53,
    comments: 4,
    url: "https://instagram.com",
  },
]

export default function InstagramFeed() {
  const [posts, setPosts] = useState(mockInstagramPosts)

  return (
    <div className="w-full">
      <div className="flex items-center justify-center mb-8">
        <Instagram className="h-6 w-6 text-primary mr-2" />
        <h2 className="text-2xl font-bold text-center">Síguenos en Instagram</h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {posts.map((post) => (
          <Link key={post.id} href={post.url} target="_blank" rel="noopener noreferrer" className="block">
            <div className="relative overflow-hidden rounded-lg aspect-square group">
              <Image
                src={post.imageUrl || "/placeholder.svg"}
                alt={post.caption}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                <div className="text-white text-center p-4">
                  <p className="text-sm line-clamp-2">{post.caption}</p>
                  <div className="flex justify-center space-x-4 mt-2">
                    <span>❤️ {post.likes}</span>
                    <span>💬 {post.comments}</span>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-6 text-center">
        <Link
          href="https://www.instagram.com/lerogosrl"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center text-primary hover:text-primary/50 font-medium"
        >
          Ver más en Instagram
          <svg className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </Link>
      </div>
    </div>
  )
}
