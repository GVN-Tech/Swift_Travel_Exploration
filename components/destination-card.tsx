"use client"

import { useState } from "react"
import { Heart, MapPin, Star, Thermometer, Clock, Camera } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface DestinationCardProps {
  destination: {
    id: string
    name: string
    country: string
    region: string
    description: string
    image: string
    rating: number
    reviewCount: number
    temperature: number
    localTime: string
    attractions: number
    activities: string[]
    budget: "budget" | "mid" | "luxury"
    climate: string
    bestTimeToVisit: string
  }
  onCardClick: (destination: any) => void
}

export function DestinationCard({ destination, onCardClick }: DestinationCardProps) {
  const [isLiked, setIsLiked] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)

  const getBudgetColor = (budget: string) => {
    switch (budget) {
      case "budget":
        return "bg-green-500/20 text-green-700 dark:text-green-300 border-green-500/30"
      case "mid":
        return "bg-yellow-500/20 text-yellow-700 dark:text-yellow-300 border-yellow-500/30"
      case "luxury":
        return "bg-purple-500/20 text-purple-700 dark:text-purple-300 border-purple-500/30"
      default:
        return "bg-gray-500/20 text-gray-700 dark:text-gray-300 border-gray-500/30"
    }
  }

  const getBudgetLabel = (budget: string) => {
    switch (budget) {
      case "budget":
        return "Budget Friendly"
      case "mid":
        return "Mid-range"
      case "luxury":
        return "Luxury"
      default:
        return "Unknown"
    }
  }

  return (
    <div className="group relative bg-white/10 dark:bg-black/10 backdrop-blur-lg rounded-2xl border border-white/20 dark:border-white/10 overflow-hidden hover:scale-105 hover:shadow-2xl transition-all duration-500 cursor-pointer">
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden">
        <div
          className={`absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-500 transition-opacity duration-300 ${
            imageLoaded ? "opacity-0" : "opacity-100"
          }`}
        >
          <div className="flex items-center justify-center h-full">
            <Camera className="h-12 w-12 text-white/50" />
          </div>
        </div>
        <img
          src={destination.image || "/placeholder.svg"}
          alt={destination.name}
          className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-110 ${
            imageLoaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageLoaded(false)}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

        {/* Like Button */}
        <button
          onClick={(e) => {
            e.stopPropagation()
            setIsLiked(!isLiked)
          }}
          className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-md rounded-full border border-white/30 hover:bg-white/30 transition-all duration-300"
        >
          <Heart
            className={`h-5 w-5 transition-all duration-300 ${isLiked ? "fill-red-500 text-red-500" : "text-white"}`}
          />
        </button>

        {/* Rating Badge */}
        <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-md rounded-full px-3 py-1 border border-white/30">
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="text-white font-medium text-sm">{destination.rating}</span>
            <span className="text-white/70 text-xs">({destination.reviewCount})</span>
          </div>
        </div>

        {/* Budget Badge */}
        <div className="absolute bottom-4 left-4">
          <Badge className={getBudgetColor(destination.budget)}>{getBudgetLabel(destination.budget)}</Badge>
        </div>
      </div>

      {/* Content */}
      <div className="p-6" onClick={() => onCardClick(destination)}>
        {/* Location */}
        <div className="flex items-center gap-2 mb-2">
          <MapPin className="h-4 w-4 text-gray-500 dark:text-gray-400" />
          <span className="text-sm text-gray-600 dark:text-gray-300">
            {destination.country} • {destination.region}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
          {destination.name}
        </h3>

        {/* Description */}
        <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-2">{destination.description}</p>

        {/* Stats Row */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Thermometer className="h-4 w-4 text-orange-500" />
              <span className="text-sm text-gray-600 dark:text-gray-300">{destination.temperature}°C</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4 text-blue-500" />
              <span className="text-sm text-gray-600 dark:text-gray-300">{destination.localTime}</span>
            </div>
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-300">{destination.attractions} attractions</div>
        </div>

        {/* Activities */}
        <div className="flex flex-wrap gap-2 mb-4">
          {destination.activities.slice(0, 3).map((activity) => (
            <Badge
              key={activity}
              variant="secondary"
              className="bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/20 text-xs"
            >
              {activity}
            </Badge>
          ))}
          {destination.activities.length > 3 && (
            <Badge
              variant="secondary"
              className="bg-gray-500/10 text-gray-700 dark:text-gray-300 border-gray-500/20 text-xs"
            >
              +{destination.activities.length - 3} more
            </Badge>
          )}
        </div>

        {/* Best Time to Visit */}
        <div className="text-xs text-gray-500 dark:text-gray-400 mb-4">Best time: {destination.bestTimeToVisit}</div>

        {/* Action Button */}
        <Button
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium rounded-xl transition-all duration-300 group-hover:shadow-lg"
          onClick={(e) => {
            e.stopPropagation()
            onCardClick(destination)
          }}
        >
          Explore Destination
        </Button>
      </div>

      {/* Hover Glow Effect */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/0 via-purple-500/0 to-indigo-500/0 group-hover:from-blue-500/10 group-hover:via-purple-500/10 group-hover:to-indigo-500/10 transition-all duration-500 pointer-events-none" />
    </div>
  )
}
