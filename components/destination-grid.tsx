"use client"

import { useState, useEffect } from "react"
import { DestinationCard } from "./destination-card"

interface FilterState {
  regions: string[]
  activities: string[]
  budget: string
  climate: string[]
}

interface DestinationGridProps {
  searchQuery: string
  filters: FilterState
  onDestinationClick: (destination: any) => void
}

// Sample destination data
const sampleDestinations = [
  {
    id: "1",
    name: "Santorini",
    country: "Greece",
    region: "europe",
    description:
      "Famous for its stunning sunsets, white-washed buildings, and crystal-clear waters. A perfect romantic getaway.",
    image: "/santorini-sunset.png",
    rating: 4.8,
    reviewCount: 2847,
    temperature: 24,
    localTime: "14:30",
    attractions: 15,
    activities: ["Culture", "Relaxation", "Food & Drink", "History"],
    budget: "luxury" as const,
    climate: "Temperate",
    bestTimeToVisit: "April - October",
  },
  {
    id: "2",
    name: "Kyoto",
    country: "Japan",
    region: "asia",
    description:
      "Ancient temples, traditional gardens, and rich cultural heritage make Kyoto a must-visit destination.",
    image: "/kyoto-temple-cherry-blossoms.png",
    rating: 4.7,
    reviewCount: 1923,
    temperature: 18,
    localTime: "22:30",
    attractions: 28,
    activities: ["Culture", "History", "Nature", "Food & Drink"],
    budget: "mid" as const,
    climate: "Temperate",
    bestTimeToVisit: "March - May, September - November",
  },
  {
    id: "3",
    name: "Bali",
    country: "Indonesia",
    region: "asia",
    description: "Tropical paradise with beautiful beaches, lush rice terraces, and vibrant Hindu culture.",
    image: "/bali-rice-beach-temple.png",
    rating: 4.6,
    reviewCount: 3156,
    temperature: 28,
    localTime: "21:30",
    attractions: 22,
    activities: ["Adventure", "Relaxation", "Nature", "Culture"],
    budget: "budget" as const,
    climate: "Tropical",
    bestTimeToVisit: "April - October",
  },
  {
    id: "4",
    name: "Patagonia",
    country: "Argentina/Chile",
    region: "americas",
    description: "Breathtaking landscapes with glaciers, mountains, and pristine wilderness for adventure seekers.",
    image: "/patagonia-glaciers.png",
    rating: 4.9,
    reviewCount: 1456,
    temperature: 8,
    localTime: "11:30",
    attractions: 12,
    activities: ["Adventure", "Nature"],
    budget: "mid" as const,
    climate: "Continental",
    bestTimeToVisit: "November - March",
  },
  {
    id: "5",
    name: "Marrakech",
    country: "Morocco",
    region: "africa",
    description: "Vibrant souks, stunning architecture, and rich Moroccan culture in the heart of North Africa.",
    image: "/marrakech-souks.png",
    rating: 4.5,
    reviewCount: 2234,
    temperature: 32,
    localTime: "13:30",
    attractions: 18,
    activities: ["Culture", "Shopping", "Food & Drink", "History"],
    budget: "budget" as const,
    climate: "Arid",
    bestTimeToVisit: "October - April",
  },
  {
    id: "6",
    name: "Sydney",
    country: "Australia",
    region: "oceania",
    description: "Iconic harbor city with world-famous landmarks, beautiful beaches, and vibrant urban culture.",
    image: "/sydney-opera-house-bridge.png",
    rating: 4.7,
    reviewCount: 2891,
    temperature: 22,
    localTime: "23:30",
    attractions: 25,
    activities: ["Culture", "Adventure", "Food & Drink", "Nightlife"],
    budget: "luxury" as const,
    climate: "Temperate",
    bestTimeToVisit: "September - November, March - May",
  },
  {
    id: "7",
    name: "Paris",
    country: "France",
    region: "europe",
    description: "The City of Light with iconic landmarks, world-class museums, and romantic atmosphere.",
    image: "/paris-eiffel-tower.png",
    rating: 4.6,
    reviewCount: 4521,
    temperature: 16,
    localTime: "14:30",
    attractions: 35,
    activities: ["Culture", "History", "Food & Drink", "Shopping"],
    budget: "luxury" as const,
    climate: "Temperate",
    bestTimeToVisit: "April - June, September - October",
  },
  {
    id: "8",
    name: "Tokyo",
    country: "Japan",
    region: "asia",
    description: "Modern metropolis blending traditional culture with cutting-edge technology and incredible cuisine.",
    image: "/tokyo-skyline-night.png",
    rating: 4.8,
    reviewCount: 3847,
    temperature: 20,
    localTime: "22:30",
    attractions: 42,
    activities: ["Culture", "Food & Drink", "Shopping", "Nightlife"],
    budget: "luxury" as const,
    climate: "Temperate",
    bestTimeToVisit: "March - May, September - November",
  },
  {
    id: "9",
    name: "New York City",
    country: "United States",
    region: "americas",
    description: "The city that never sleeps, with iconic skylines, Broadway shows, and diverse neighborhoods.",
    image: "/new-york-city-skyline.png",
    rating: 4.5,
    reviewCount: 5234,
    temperature: 18,
    localTime: "08:30",
    attractions: 48,
    activities: ["Culture", "Shopping", "Nightlife", "Food & Drink"],
    budget: "luxury" as const,
    climate: "Continental",
    bestTimeToVisit: "April - June, September - November",
  },
  {
    id: "10",
    name: "London",
    country: "United Kingdom",
    region: "europe",
    description: "Historic capital with royal palaces, world-class museums, and vibrant cultural scene.",
    image: "/london-big-ben.png",
    rating: 4.4,
    reviewCount: 4156,
    temperature: 14,
    localTime: "13:30",
    attractions: 38,
    activities: ["Culture", "History", "Shopping", "Food & Drink"],
    budget: "luxury" as const,
    climate: "Temperate",
    bestTimeToVisit: "May - September",
  },
  {
    id: "11",
    name: "Cape Town",
    country: "South Africa",
    region: "africa",
    description: "Stunning coastal city with Table Mountain, wine regions, and rich cultural heritage.",
    image: "/cape-town-table-mountain.png",
    rating: 4.7,
    reviewCount: 2156,
    temperature: 22,
    localTime: "15:30",
    attractions: 24,
    activities: ["Adventure", "Nature", "Food & Drink", "Culture"],
    budget: "mid" as const,
    climate: "Temperate",
    bestTimeToVisit: "November - March",
  },
  {
    id: "12",
    name: "Rio de Janeiro",
    country: "Brazil",
    region: "americas",
    description: "Vibrant beach city with Christ the Redeemer, Carnival culture, and stunning landscapes.",
    image: "/rio-christ-redeemer.png",
    rating: 4.6,
    reviewCount: 3421,
    temperature: 26,
    localTime: "10:30",
    attractions: 28,
    activities: ["Adventure", "Culture", "Relaxation", "Nightlife"],
    budget: "mid" as const,
    climate: "Tropical",
    bestTimeToVisit: "December - March",
  },
  {
    id: "13",
    name: "Dubai",
    country: "United Arab Emirates",
    region: "asia",
    description: "Futuristic city with luxury shopping, modern architecture, and desert adventures.",
    image: "/dubai-burj-khalifa.png",
    rating: 4.5,
    reviewCount: 2987,
    temperature: 35,
    localTime: "17:30",
    attractions: 32,
    activities: ["Shopping", "Adventure", "Relaxation", "Food & Drink"],
    budget: "luxury" as const,
    climate: "Arid",
    bestTimeToVisit: "November - March",
  },
  {
    id: "14",
    name: "Iceland",
    country: "Iceland",
    region: "europe",
    description: "Land of fire and ice with geysers, waterfalls, Northern Lights, and dramatic landscapes.",
    image: "/iceland-northern-lights-winter.png",
    rating: 4.9,
    reviewCount: 1876,
    temperature: 2,
    localTime: "13:30",
    attractions: 18,
    activities: ["Adventure", "Nature"],
    budget: "luxury" as const,
    climate: "Polar",
    bestTimeToVisit: "June - August, September - March (Northern Lights)",
  },
  {
    id: "15",
    name: "Maldives",
    country: "Maldives",
    region: "asia",
    description: "Tropical paradise with overwater bungalows, pristine beaches, and crystal-clear lagoons.",
    image: "/maldives-bungalows.png",
    rating: 4.8,
    reviewCount: 2134,
    temperature: 30,
    localTime: "19:30",
    attractions: 8,
    activities: ["Relaxation", "Adventure", "Nature"],
    budget: "luxury" as const,
    climate: "Tropical",
    bestTimeToVisit: "November - April",
  },
]

export function DestinationGrid({ searchQuery, filters, onDestinationClick }: DestinationGridProps) {
  const [filteredDestinations, setFilteredDestinations] = useState(sampleDestinations)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    setIsLoading(true)

    // Simulate API call delay
    const timer = setTimeout(() => {
      let filtered = sampleDestinations

      // Apply search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        filtered = filtered.filter(
          (dest) =>
            dest.name.toLowerCase().includes(query) ||
            dest.country.toLowerCase().includes(query) ||
            dest.region.toLowerCase().includes(query) ||
            dest.description.toLowerCase().includes(query) ||
            dest.activities.some((activity) => activity.toLowerCase().includes(query)) ||
            dest.climate.toLowerCase().includes(query),
        )
      }

      // Apply region filter
      if (filters.regions.length > 0) {
        filtered = filtered.filter((dest) =>
          filters.regions.some((region) => dest.region.toLowerCase() === region.toLowerCase()),
        )
      }

      // Apply activities filter
      if (filters.activities.length > 0) {
        filtered = filtered.filter((dest) => filters.activities.some((activity) => dest.activities.includes(activity)))
      }

      // Apply budget filter
      if (filters.budget) {
        filtered = filtered.filter((dest) => dest.budget === filters.budget)
      }

      // Apply climate filter
      if (filters.climate.length > 0) {
        filtered = filtered.filter((dest) => filters.climate.includes(dest.climate))
      }

      setFilteredDestinations(filtered)
      setIsLoading(false)
    }, 300)

    return () => clearTimeout(timer)
  }, [searchQuery, filters])

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="bg-white/10 dark:bg-black/10 backdrop-blur-lg rounded-2xl border border-white/20 dark:border-white/10 overflow-hidden animate-pulse"
          >
            <div className="h-64 bg-gray-300/20 dark:bg-gray-700/20" />
            <div className="p-6 space-y-4">
              <div className="h-4 bg-gray-300/20 dark:bg-gray-700/20 rounded w-3/4" />
              <div className="h-6 bg-gray-300/20 dark:bg-gray-700/20 rounded w-1/2" />
              <div className="h-4 bg-gray-300/20 dark:bg-gray-700/20 rounded w-full" />
              <div className="h-4 bg-gray-300/20 dark:bg-gray-700/20 rounded w-2/3" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (filteredDestinations.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="bg-white/10 dark:bg-black/10 backdrop-blur-lg rounded-2xl border border-white/20 dark:border-white/10 p-12">
          <div className="text-6xl mb-4">🌍</div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No destinations found</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Try adjusting your search criteria or filters to discover amazing destinations.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {filteredDestinations.map((destination, index) => (
        <div key={destination.id} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
          <DestinationCard destination={destination} onCardClick={onDestinationClick} />
        </div>
      ))}
    </div>
  )
}
