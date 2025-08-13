"use client"

import { useState, useEffect } from "react"
import { ThemeToggle } from "@/components/theme-toggle"
import { SearchFilters } from "@/components/search-filters"
import { DestinationGrid } from "@/components/destination-grid"
import { DestinationModal } from "@/components/destination-modal"
import { Search, MapPin, Calendar, Users, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { Footer } from "@/components/footer"

interface FilterState {
  regions: string[]
  activities: string[]
  budget: string
  climate: string[]
}

interface HeroSearchState {
  destination: string
  checkIn: string
  checkOut: string
  travelers: string
}

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filters, setFilters] = useState<FilterState>({
    regions: [],
    activities: [],
    budget: "",
    climate: [],
  })

  const [heroSearch, setHeroSearch] = useState<HeroSearchState>({
    destination: "",
    checkIn: "",
    checkOut: "",
    travelers: "1",
  })

  const [selectedDestination, setSelectedDestination] = useState<any>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)

  const heroImages = [
    {
      url: "/santorini-sunset.png",
      alt: "Santorini, Greece - White buildings with blue domes at sunset",
    },
    {
      url: "/bali-rice-terraces-paradise.png",
      alt: "Bali, Indonesia - Lush green rice terraces in tropical paradise",
    },
    {
      url: "/kyoto-cherry-blossoms-temple.png",
      alt: "Kyoto, Japan - Cherry blossoms blooming around traditional temple",
    },
    {
      url: "/patagonia-dramatic-landscape.png",
      alt: "Patagonia - Dramatic mountain peaks reflected in glacial lakes",
    },
    {
      url: "/maldives-bungalows.png",
      alt: "Maldives - Overwater bungalows in crystal clear turquoise water",
    },
    {
      url: "/iceland-northern-lights-winter.png",
      alt: "Iceland - Northern lights dancing across the winter sky",
    },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length)
    }, 5000) // Change slide every 5 seconds

    return () => clearInterval(interval)
  }, [heroImages.length])

  const handleSearchChange = (query: string) => {
    setSearchQuery(query)
  }

  const handleFiltersChange = (newFilters: FilterState) => {
    setFilters(newFilters)
  }

  const handleHeroSearchChange = (field: keyof HeroSearchState, value: string) => {
    setHeroSearch((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleExploreDestinations = () => {
    // Apply hero search to main search
    setSearchQuery(heroSearch.destination)

    // Scroll to results section
    const resultsSection = document.getElementById("results-section")
    if (resultsSection) {
      resultsSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  }

  const handleDestinationClick = (destination: any) => {
    setSelectedDestination(destination)
    setIsModalOpen(true)
    document.body.style.overflow = "hidden"
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setSelectedDestination(null)
    document.body.style.overflow = "unset"
  }

  return (
    <div className="min-h-screen">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/10 backdrop-blur-md border-b border-white/20 dark:bg-black/10 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">TE</span>
              </div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-purple-400">
                Travel Explorer
              </h1>
            </div>
            <div className="flex items-center gap-2">
              {/* Added API setup link */}
              <Link href="/api-setup">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
                >
                  <Settings className="h-4 w-4 mr-1" />
                  API Setup
                </Button>
              </Link>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </nav>

      <main className="pt-16">
        <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            {heroImages.map((image, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                  index === currentSlide ? "opacity-100" : "opacity-0"
                }`}
              >
                <img src={image.url || "/placeholder.svg"} alt={image.alt} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 dark:bg-black/60"></div>
              </div>
            ))}
          </div>

          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-400/30 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
            <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-400/30 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
            <div className="absolute top-40 left-40 w-80 h-80 bg-indigo-400/30 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
          </div>

          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
            <div className="flex space-x-2">
              {heroImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide ? "bg-white scale-125" : "bg-white/50 hover:bg-white/75"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
            <div className="mb-12">
              <h2 className="text-5xl md:text-7xl font-bold mb-6 text-white drop-shadow-2xl animate-fade-in">
                Discover Amazing
                <br />
                <span className="text-4xl md:text-6xl bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
                  Destinations
                </span>
              </h2>
              <p className="text-xl text-white/90 max-w-3xl mx-auto mb-8 animate-fade-in-delay drop-shadow-lg">
                Explore the world's most beautiful places with live weather, local attractions, and insider insights
                from fellow travelers
              </p>
            </div>

            <div className="max-w-4xl mx-auto mb-12 animate-fade-in-delay-2">
              <div className="bg-white/20 dark:bg-black/20 backdrop-blur-lg rounded-2xl border border-white/30 dark:border-white/10 p-8 shadow-2xl">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                  <div className="relative">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 text-left">
                      Destination
                    </label>
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5 mt-3" />
                    <Input
                      placeholder="Where to?"
                      value={heroSearch.destination}
                      onChange={(e) => handleHeroSearchChange("destination", e.target.value)}
                      className="pl-10 h-12 bg-white/50 dark:bg-black/30 border-white/30 dark:border-white/20 backdrop-blur-sm rounded-xl text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500/50 transition-all duration-300"
                    />
                  </div>
                  <div className="relative">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 text-left">
                      Check-in Date
                    </label>
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5 mt-3" />
                    <Input
                      type="date"
                      value={heroSearch.checkIn}
                      onChange={(e) => handleHeroSearchChange("checkIn", e.target.value)}
                      min={new Date().toISOString().split("T")[0]}
                      className="pl-10 h-12 bg-white/50 dark:bg-black/30 border-white/30 dark:border-white/20 backdrop-blur-sm rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500/50 transition-all duration-300"
                    />
                  </div>
                  <div className="relative">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 text-left">
                      Check-out Date
                    </label>
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5 mt-3" />
                    <Input
                      type="date"
                      value={heroSearch.checkOut}
                      onChange={(e) => handleHeroSearchChange("checkOut", e.target.value)}
                      min={heroSearch.checkIn || new Date().toISOString().split("T")[0]}
                      className="pl-10 h-12 bg-white/50 dark:bg-black/30 border border-white/30 dark:border-white/20 backdrop-blur-sm rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500/50 transition-all duration-300"
                    />
                  </div>
                  <div className="relative">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 text-left">
                      Travelers
                    </label>
                    <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5 mt-3" />
                    <select
                      value={heroSearch.travelers}
                      onChange={(e) => handleHeroSearchChange("travelers", e.target.value)}
                      className="w-full pl-10 h-12 bg-white/50 dark:bg-black/30 border border-white/30 dark:border-white/20 backdrop-blur-sm rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500/50 transition-all duration-300 appearance-none cursor-pointer"
                    >
                      <option value="1">1 Traveler</option>
                      <option value="2">2 Travelers</option>
                      <option value="3">3 Travelers</option>
                      <option value="4">4 Travelers</option>
                      <option value="5">5 Travelers</option>
                      <option value="6">6+ Travelers</option>
                    </select>
                  </div>
                </div>

                <Button
                  onClick={handleExploreDestinations}
                  className="w-full md:w-auto px-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                >
                  <Search className="mr-2 h-5 w-5" />
                  Explore Destinations
                </Button>

                {(heroSearch.destination || heroSearch.checkIn || heroSearch.checkOut) && (
                  <div className="mt-4 p-4 bg-white/10 dark:bg-black/10 rounded-lg border border-white/20 dark:border-white/10">
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {heroSearch.destination && `Searching for: ${heroSearch.destination}`}
                      {heroSearch.checkIn &&
                        heroSearch.checkOut &&
                        ` • ${heroSearch.checkIn} to ${heroSearch.checkOut}`}
                      {heroSearch.travelers &&
                        ` • ${heroSearch.travelers} traveler${heroSearch.travelers !== "1" ? "s" : ""}`}
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto animate-fade-in-delay-3">
              <div className="bg-white/10 dark:bg-black/10 backdrop-blur-md rounded-xl p-6 border border-white/20 dark:border-white/10">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">195+</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">Countries</div>
              </div>
              <div className="bg-white/10 dark:bg-black/10 backdrop-blur-md rounded-xl p-6 border border-white/20 dark:border-white/10">
                <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">10K+</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">Attractions</div>
              </div>
              <div className="bg-white/10 dark:bg-black/10 backdrop-blur-md rounded-xl p-6 border border-white/20 dark:border-white/10">
                <div className="text-3xl font-bold text-indigo-600 dark:text-indigo-400 mb-2">Live</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">Weather</div>
              </div>
              <div className="bg-white/10 dark:bg-black/10 backdrop-blur-md rounded-xl p-6 border border-white/20 dark:border-white/10">
                <div className="text-3xl font-bold text-teal-600 dark:text-teal-400 mb-2">24/7</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">Support</div>
              </div>
            </div>
          </div>
        </div>

        <section id="results-section" className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Find Your Perfect Destination</h3>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Use our advanced search and filters to discover destinations that match your preferences
              </p>
            </div>

            <SearchFilters onSearchChange={handleSearchChange} onFiltersChange={handleFiltersChange} />

            <DestinationGrid searchQuery={searchQuery} filters={filters} onDestinationClick={handleDestinationClick} />
          </div>
        </section>
      </main>

      <DestinationModal destination={selectedDestination} isOpen={isModalOpen} onClose={closeModal} />
      <Footer />
    </div>
  )
}
