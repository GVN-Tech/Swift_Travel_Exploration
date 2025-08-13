"use client"

import { ThemeToggle } from "@/components/theme-toggle"
import { ArrowLeft, MapPin, Star } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState } from "react"

export default function DestinationsPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const popularDestinations = [
    { name: "Paris", country: "France", rating: 4.8, image: "/paris-eiffel-tower.png" },
    { name: "Tokyo", country: "Japan", rating: 4.7, image: "/tokyo-skyline-night.png" },
    { name: "New York", country: "USA", rating: 4.6, image: "/new-york-city-skyline.png" },
    { name: "London", country: "UK", rating: 4.7, image: "/london-big-ben.png" },
    { name: "Rome", country: "Italy", rating: 4.8, image: "/rome-colosseum.png" },
    { name: "Barcelona", country: "Spain", rating: 4.6, image: "/barcelona-sagrada-familia.png" },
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
                  Popular Destinations
                </h1>
              </div>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </nav>

      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Discover Amazing Destinations</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Explore the world's most popular travel destinations with detailed information, weather data, and local
              attractions.
            </p>
          </div>

          <div className="max-w-md mx-auto mb-12">
            <Input
              placeholder="Search destinations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-12 bg-white/50 dark:bg-black/30 border-white/30 dark:border-white/20 backdrop-blur-sm rounded-xl"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {popularDestinations
              .filter(
                (dest) =>
                  dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  dest.country.toLowerCase().includes(searchQuery.toLowerCase()),
              )
              .map((destination, index) => (
                <div
                  key={destination.name}
                  className="bg-white/10 dark:bg-black/10 backdrop-blur-lg rounded-2xl border border-white/20 dark:border-white/10 overflow-hidden hover:transform hover:scale-105 transition-all duration-300"
                >
                  <img
                    src={destination.image || "/placeholder.svg"}
                    alt={destination.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{destination.name}</h3>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm text-gray-600 dark:text-gray-300">{destination.rating}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mb-4">
                      <MapPin className="h-4 w-4 text-gray-500" />
                      <span className="text-gray-600 dark:text-gray-300">{destination.country}</span>
                    </div>
                    <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
                      Explore Destination
                    </Button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </main>
    </div>
  )
}
