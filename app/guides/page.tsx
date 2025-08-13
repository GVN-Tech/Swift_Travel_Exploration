"use client"

import { ThemeToggle } from "@/components/theme-toggle"
import { ArrowLeft, Clock, User, Calendar } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function GuidesPage() {
  const travelGuides = [
    {
      title: "Ultimate Guide to European Backpacking",
      author: "Sarah Johnson",
      readTime: "15 min read",
      publishDate: "Dec 15, 2024",
      image: "/european-backpacking.png",
      excerpt:
        "Everything you need to know about backpacking through Europe on a budget, including routes, accommodations, and insider tips.",
    },
    {
      title: "Best Time to Visit Southeast Asia",
      author: "Mike Chen",
      readTime: "8 min read",
      publishDate: "Dec 12, 2024",
      image: "/southeast-asia-temples-beaches.png",
      excerpt:
        "A comprehensive guide to weather patterns, festivals, and seasonal highlights across Southeast Asian countries.",
    },
    {
      title: "Solo Female Travel Safety Guide",
      author: "Emma Rodriguez",
      readTime: "12 min read",
      publishDate: "Dec 10, 2024",
      image: "/placeholder-o37j7.png",
      excerpt: "Essential safety tips, recommended destinations, and practical advice for women traveling alone.",
    },
    {
      title: "Photography Tips for Travel",
      author: "David Kim",
      readTime: "10 min read",
      publishDate: "Dec 8, 2024",
      image: "/golden-hour-travel.png",
      excerpt:
        "Capture stunning travel memories with these professional photography techniques and equipment recommendations.",
    },
  ]

  return (
    <div className="min-h-screen">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/10 backdrop-blur-md border-b border-white/20 dark:bg-black/10 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Explorer
                </Button>
              </Link>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">TE</span>
                </div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-purple-400">
                  Travel Guides
                </h1>
              </div>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </nav>

      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Travel Guides & Tips</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Expert advice, insider tips, and comprehensive guides to help you plan your perfect trip.
            </p>
          </div>

          <div className="space-y-8">
            {travelGuides.map((guide, index) => (
              <article
                key={index}
                className="bg-white/10 dark:bg-black/10 backdrop-blur-lg rounded-2xl border border-white/20 dark:border-white/10 overflow-hidden hover:transform hover:scale-[1.02] transition-all duration-300"
              >
                <div className="md:flex">
                  <div className="md:w-1/3">
                    <img
                      src={guide.image || "/placeholder.svg"}
                      alt={guide.title}
                      className="w-full h-48 md:h-full object-cover"
                    />
                  </div>
                  <div className="md:w-2/3 p-6">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">{guide.title}</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">{guide.excerpt}</p>
                    <div className="flex items-center gap-6 text-sm text-gray-500 dark:text-gray-400 mb-4">
                      <div className="flex items-center gap-1">
                        <User className="h-4 w-4" />
                        <span>{guide.author}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>{guide.readTime}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <span>{guide.publishDate}</span>
                      </div>
                    </div>
                    <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
                      Read Guide
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
