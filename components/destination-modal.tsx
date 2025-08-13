"use client"

import { useState, useEffect, useRef } from "react"
import {
  X,
  MapPin,
  Star,
  Clock,
  Calendar,
  Heart,
  Share2,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Sun,
  CloudRain,
  Wind,
  Eye,
  Droplets,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface DestinationModalProps {
  destination: any
  isOpen: boolean
  onClose: () => void
}

interface WeatherData {
  current: {
    temperature: number
    condition: string
    humidity: number
    windSpeed: number
    visibility: number
    uvIndex: number
    icon: string
  }
  forecast: Array<{
    day: string
    high: number
    low: number
    condition: string
    icon: string
  }>
}

interface Attraction {
  id: string
  name: string
  type: string
  rating: number
  distance: string
  image: string
  description: string
}

export function DestinationModal({ destination, isOpen, onClose }: DestinationModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isLiked, setIsLiked] = useState(false)
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null)
  const [attractions, setAttractions] = useState<Attraction[]>([])
  const [localTime, setLocalTime] = useState("")
  const [activeTab, setActiveTab] = useState("weather")
  const contentRef = useRef<HTMLDivElement>(null)

  const getLocationImages = (locationName: string, country: string) => {
    const baseUrl = "https://images.unsplash.com/photo"
    const locationQueries = {
      Santorini: [
        `${baseUrl}-1570077893649-d4c7e2b6b6b6?w=600&h=400&fit=crop&q=80`, // Santorini sunset
        `${baseUrl}-1613395877344-13d4a8e7d6e6?w=600&h=400&fit=crop&q=80`, // White buildings
        `${baseUrl}-1570077893649-d4c7e2b6b6b6?w=600&h=400&fit=crop&q=80`, // Blue domes
        `${baseUrl}-1613395877344-13d4a8e7d6e6?w=600&h=400&fit=crop&q=80`, // Oia village
      ],
      Kyoto: [
        `${baseUrl}-1545569341-9eb8b30979d9?w=600&h=400&fit=crop&q=80`, // Fushimi Inari
        `${baseUrl}-1493976040374-85c8e12f0c0e?w=600&h=400&fit=crop&q=80`, // Bamboo forest
        `${baseUrl}-1528360983277-13d401cdc186?w=600&h=400&fit=crop&q=80`, // Temple
        `${baseUrl}-1493976040374-85c8e12f0c0e?w=600&h=400&fit=crop&q=80`, // Cherry blossoms
      ],
      Bali: [
        `${baseUrl}-1537953773345-d172529d1d99?w=600&h=400&fit=crop&q=80`, // Rice terraces
        `${baseUrl}-1518548419970-58e3b4079ab2?w=600&h=400&fit=crop&q=80`, // Beach
        `${baseUrl}-1537953773345-d172529d1d99?w=600&h=400&fit=crop&q=80`, // Temple
        `${baseUrl}-1518548419970-58e3b4079ab2?w=600&h=400&fit=crop&q=80`, // Sunset
      ],
      Patagonia: [
        `${baseUrl}-1551698618-1dfe5d97a563?w=600&h=400&fit=crop&q=80`, // Mountains
        `${baseUrl}-1551698618-1dfe5d97a563?w=600&h=400&fit=crop&q=80`, // Glacier
        `${baseUrl}-1551698618-1dfe5d97a563?w=600&h=400&fit=crop&q=80`, // Lake
        `${baseUrl}-1551698618-1dfe5d97a563?w=600&h=400&fit=crop&q=80`, // Wildlife
      ],
      Marrakech: [
        `${baseUrl}-1539650116574-75c0c6d73d0e?w=600&h=400&fit=crop&q=80`, // Medina
        `${baseUrl}-1539650116574-75c0c6d73d0e?w=600&h=400&fit=crop&q=80`, // Souks
        `${baseUrl}-1539650116574-75c0c6d73d0e?w=600&h=400&fit=crop&q=80`, // Architecture
        `${baseUrl}-1539650116574-75c0c6d73d0e?w=600&h=400&fit=crop&q=80`, // Gardens
      ],
      Sydney: [
        `${baseUrl}-1506905925346-21bda4d32df4?w=600&h=400&fit=crop&q=80`, // Opera House
        `${baseUrl}-1506905925346-21bda4d32df4?w=600&h=400&fit=crop&q=80`, // Harbor Bridge
        `${baseUrl}-1506905925346-21bda4d32df4?w=600&h=400&fit=crop&q=80`, // Bondi Beach
        `${baseUrl}-1506905925346-21bda4d32df4?w=600&h=400&fit=crop&q=80`, // Skyline
      ],
    }

    return (
      locationQueries[locationName as keyof typeof locationQueries] || [
        destination?.image || "/placeholder.svg",
        `/placeholder.svg?height=400&width=600&query=${locationName} landscape`,
        `/placeholder.svg?height=400&width=600&query=${locationName} culture`,
        `/placeholder.svg?height=400&width=600&query=${locationName} attractions`,
      ]
    )
  }

  const images = getLocationImages(destination?.name, destination?.country)

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element && contentRef.current) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
        inline: "nearest",
      })
    }
  }

  const handleTabChange = (value: string) => {
    setActiveTab(value)
    setTimeout(() => scrollToSection(`tab-${value}`), 100)
  }

  // Sample weather data
  useEffect(() => {
    if (isOpen && destination) {
      // Simulate API calls
      setTimeout(() => {
        setWeatherData({
          current: {
            temperature: destination.temperature || 22,
            condition: "Partly Cloudy",
            humidity: 65,
            windSpeed: 12,
            visibility: 10,
            uvIndex: 6,
            icon: "partly-cloudy",
          },
          forecast: [
            { day: "Today", high: 26, low: 18, condition: "Sunny", icon: "sunny" },
            { day: "Tomorrow", high: 24, low: 16, condition: "Cloudy", icon: "cloudy" },
            { day: "Wed", high: 22, low: 14, condition: "Rainy", icon: "rainy" },
            { day: "Thu", high: 25, low: 17, condition: "Sunny", icon: "sunny" },
            { day: "Fri", high: 23, low: 15, condition: "Partly Cloudy", icon: "partly-cloudy" },
          ],
        })

        const locationAttractions = {
          Santorini: [
            {
              id: "1",
              name: "Oia Village",
              type: "Historic Village",
              rating: 4.8,
              distance: "2.5 km",
              image: `https://images.unsplash.com/photo-1613395877344-13d4a8e7d6e6?w=300&h=200&fit=crop&q=80`,
              description: "Famous for stunning sunsets and traditional Cycladic architecture.",
            },
            {
              id: "2",
              name: "Red Beach",
              type: "Natural Wonder",
              rating: 4.6,
              distance: "8.2 km",
              image: `https://images.unsplash.com/photo-1570077893649-d4c7e2b6b6b6?w=300&h=200&fit=crop&q=80`,
              description: "Unique red volcanic sand beach with dramatic cliffs.",
            },
            {
              id: "3",
              name: "Akrotiri Archaeological Site",
              type: "Historical Site",
              rating: 4.7,
              distance: "12.1 km",
              image: `https://images.unsplash.com/photo-1613395877344-13d4a8e7d6e6?w=300&h=200&fit=crop&q=80`,
              description: "Ancient Minoan Bronze Age settlement preserved in volcanic ash.",
            },
          ],
          Kyoto: [
            {
              id: "1",
              name: "Fushimi Inari Shrine",
              type: "Religious Site",
              rating: 4.9,
              distance: "5.2 km",
              image: `https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=300&h=200&fit=crop&q=80`,
              description: "Famous for thousands of vermillion torii gates.",
            },
            {
              id: "2",
              name: "Arashiyama Bamboo Grove",
              type: "Natural Wonder",
              rating: 4.7,
              distance: "12.8 km",
              image: `https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=300&h=200&fit=crop&q=80`,
              description: "Enchanting bamboo forest with filtered sunlight.",
            },
            {
              id: "3",
              name: "Kiyomizu-dera Temple",
              type: "Historical Site",
              rating: 4.8,
              distance: "3.1 km",
              image: `https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=300&h=200&fit=crop&q=80`,
              description: "UNESCO World Heritage wooden temple with city views.",
            },
          ],
        }

        setAttractions(
          locationAttractions[destination.name as keyof typeof locationAttractions] || [
            {
              id: "1",
              name: `${destination.name} Historic Center`,
              type: "Historical Site",
              rating: 4.7,
              distance: "0.5 km",
              image: `/placeholder.svg?height=200&width=300&query=${destination.name} historic center`,
              description: "Explore the rich history and architecture of the old town.",
            },
            {
              id: "2",
              name: `${destination.name} Beach`,
              type: "Natural Wonder",
              rating: 4.8,
              distance: "2.1 km",
              image: `/placeholder.svg?height=200&width=300&query=${destination.name} beach`,
              description: "Crystal clear waters and pristine sandy beaches.",
            },
            {
              id: "3",
              name: `Local Market`,
              type: "Cultural Experience",
              rating: 4.5,
              distance: "1.2 km",
              image: `/placeholder.svg?height=200&width=300&query=${destination.name} market`,
              description: "Authentic local products and traditional crafts.",
            },
          ],
        )
      }, 500)

      // Update local time every second
      const timeInterval = setInterval(() => {
        const now = new Date()
        setLocalTime(now.toLocaleTimeString("en-US", { hour12: false }))
      }, 1000)

      return () => clearInterval(timeInterval)
    }
  }, [isOpen, destination])

  const getWeatherIcon = (condition: string) => {
    switch (condition.toLowerCase()) {
      case "sunny":
        return <Sun className="h-6 w-6 text-yellow-500" />
      case "cloudy":
        return <Cloud className="h-6 w-6 text-gray-500" />
      case "rainy":
        return <CloudRain className="h-6 w-6 text-blue-500" />
      case "partly-cloudy":
      default:
        return <Cloud className="h-6 w-6 text-gray-400" />
    }
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  if (!isOpen || !destination) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="relative w-full max-w-6xl max-h-[90vh] bg-white/10 dark:bg-black/10 backdrop-blur-lg rounded-3xl border border-white/20 dark:border-white/10 overflow-hidden animate-fade-in">
        {/* Header */}
        <div className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-black/50 to-transparent p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-white" />
                <span className="text-white font-medium">
                  {destination.name}, {destination.country}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="text-white text-sm">{destination.rating}</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsLiked(!isLiked)}
                className="h-10 w-10 bg-white/20 backdrop-blur-md rounded-full border border-white/30 hover:bg-white/30"
              >
                <Heart className={`h-5 w-5 ${isLiked ? "fill-red-500 text-red-500" : "text-white"}`} />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-10 w-10 bg-white/20 backdrop-blur-md rounded-full border border-white/30 hover:bg-white/30"
              >
                <Share2 className="h-5 w-5 text-white" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="h-10 w-10 bg-white/20 backdrop-blur-md rounded-full border border-white/30 hover:bg-white/30"
              >
                <X className="h-5 w-5 text-white" />
              </Button>
            </div>
          </div>
        </div>

        <div className="flex h-full max-h-[90vh] overflow-hidden">
          {/* Image Gallery */}
          <div className="relative w-1/2 h-full">
            <img
              src={images[currentImageIndex] || "/placeholder.svg"}
              alt={destination.name}
              className="w-full h-full object-cover transition-all duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/30" />

            {/* Image Navigation */}
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 p-2 bg-white/20 backdrop-blur-md rounded-full border border-white/30 hover:bg-white/30 transition-all duration-300 hover:scale-110"
            >
              <ChevronLeft className="h-5 w-5 text-white" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 p-2 bg-white/20 backdrop-blur-md rounded-full border border-white/30 hover:bg-white/30 transition-all duration-300 hover:scale-110"
            >
              <ChevronRight className="h-5 w-5 text-white" />
            </button>

            {/* Image Indicators */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 hover:scale-125 ${
                    index === currentImageIndex ? "bg-white" : "bg-white/50"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="w-1/2 h-full overflow-y-auto scroll-smooth" ref={contentRef}>
            <div className="p-8">
              {/* Title and Description */}
              <div className="mb-8" id="destination-info">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">{destination.name}</h2>
                <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">{destination.description}</p>
              </div>

              {/* Quick Info */}
              <div className="grid grid-cols-2 gap-4 mb-8" id="quick-info">
                <div className="bg-white/10 dark:bg-black/10 backdrop-blur-md rounded-xl p-4 border border-white/20 dark:border-white/10 hover:bg-white/20 dark:hover:bg-black/20 transition-all duration-300">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="h-5 w-5 text-blue-500" />
                    <span className="text-sm text-gray-600 dark:text-gray-300">Local Time</span>
                  </div>
                  <div className="text-xl font-semibold text-gray-900 dark:text-white">{localTime}</div>
                </div>
                <div className="bg-white/10 dark:bg-black/10 backdrop-blur-md rounded-xl p-4 border border-white/20 dark:border-white/10 hover:bg-white/20 dark:hover:bg-black/20 transition-all duration-300">
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="h-5 w-5 text-green-500" />
                    <span className="text-sm text-gray-600 dark:text-gray-300">Best Time</span>
                  </div>
                  <div className="text-sm font-medium text-gray-900 dark:text-white">{destination.bestTimeToVisit}</div>
                </div>
              </div>

              {/* Tabs */}
              <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
                <TabsList className="grid w-full grid-cols-3 bg-white/10 dark:bg-black/10 backdrop-blur-md border border-white/20 dark:border-white/10">
                  <TabsTrigger
                    value="weather"
                    className="data-[state=active]:bg-blue-500 data-[state=active]:text-white transition-all duration-300"
                  >
                    Weather
                  </TabsTrigger>
                  <TabsTrigger
                    value="attractions"
                    className="data-[state=active]:bg-blue-500 data-[state=active]:text-white transition-all duration-300"
                  >
                    Attractions
                  </TabsTrigger>
                  <TabsTrigger
                    value="details"
                    className="data-[state=active]:bg-blue-500 data-[state=active]:text-white transition-all duration-300"
                  >
                    Details
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="weather" className="mt-6" id="tab-weather">
                  {weatherData && (
                    <div className="space-y-6">
                      {/* Current Weather */}
                      <div className="bg-white/10 dark:bg-black/10 backdrop-blur-md rounded-xl p-6 border border-white/20 dark:border-white/10 hover:bg-white/20 dark:hover:bg-black/20 transition-all duration-300">
                        <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Current Weather</h4>
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-4">
                            {getWeatherIcon(weatherData.current.icon)}
                            <div>
                              <div className="text-3xl font-bold text-gray-900 dark:text-white">
                                {weatherData.current.temperature}°C
                              </div>
                              <div className="text-sm text-gray-600 dark:text-gray-300">
                                {weatherData.current.condition}
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="flex items-center gap-2">
                            <Droplets className="h-4 w-4 text-blue-500" />
                            <span className="text-sm text-gray-600 dark:text-gray-300">
                              Humidity: {weatherData.current.humidity}%
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Wind className="h-4 w-4 text-gray-500" />
                            <span className="text-sm text-gray-600 dark:text-gray-300">
                              Wind: {weatherData.current.windSpeed} km/h
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Eye className="h-4 w-4 text-purple-500" />
                            <span className="text-sm text-gray-600 dark:text-gray-300">
                              Visibility: {weatherData.current.visibility} km
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Sun className="h-4 w-4 text-orange-500" />
                            <span className="text-sm text-gray-600 dark:text-gray-300">
                              UV Index: {weatherData.current.uvIndex}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* 5-Day Forecast */}
                      <div className="bg-white/10 dark:bg-black/10 backdrop-blur-md rounded-xl p-6 border border-white/20 dark:border-white/10 hover:bg-white/20 dark:hover:bg-black/20 transition-all duration-300">
                        <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">5-Day Forecast</h4>
                        <div className="space-y-3">
                          {weatherData.forecast.map((day, index) => (
                            <div
                              key={index}
                              className="flex items-center justify-between hover:bg-white/10 dark:hover:bg-black/10 p-2 rounded-lg transition-all duration-200"
                            >
                              <div className="flex items-center gap-3">
                                {getWeatherIcon(day.icon)}
                                <span className="text-sm font-medium text-gray-900 dark:text-white w-16">
                                  {day.day}
                                </span>
                                <span className="text-sm text-gray-600 dark:text-gray-300">{day.condition}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-semibold text-gray-900 dark:text-white">{day.high}°</span>
                                <span className="text-sm text-gray-500 dark:text-gray-400">{day.low}°</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </TabsContent>

                <TabsContent value="attractions" className="mt-6" id="tab-attractions">
                  <div className="space-y-4">
                    {attractions.map((attraction, index) => (
                      <div
                        key={attraction.id}
                        className="bg-white/10 dark:bg-black/10 backdrop-blur-md rounded-xl p-4 border border-white/20 dark:border-white/10 hover:bg-white/20 dark:hover:bg-black/20 transition-all duration-300 hover:scale-[1.02] cursor-pointer"
                        style={{ animationDelay: `${index * 0.1}s` }}
                      >
                        <div className="flex gap-4">
                          <img
                            src={attraction.image || "/placeholder.svg"}
                            alt={attraction.name}
                            className="w-20 h-20 object-cover rounded-lg transition-all duration-300 hover:scale-110"
                          />
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-2">
                              <h5 className="font-semibold text-gray-900 dark:text-white">{attraction.name}</h5>
                              <div className="flex items-center gap-1">
                                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                <span className="text-sm text-gray-600 dark:text-gray-300">{attraction.rating}</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-4 mb-2">
                              <Badge variant="secondary" className="text-xs">
                                {attraction.type}
                              </Badge>
                              <span className="text-sm text-gray-600 dark:text-gray-300">{attraction.distance}</span>
                            </div>
                            <p className="text-sm text-gray-600 dark:text-gray-300">{attraction.description}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="details" className="mt-6" id="tab-details">
                  <div className="space-y-6">
                    {/* Activities */}
                    <div className="bg-white/10 dark:bg-black/10 backdrop-blur-md rounded-xl p-6 border border-white/20 dark:border-white/10 hover:bg-white/20 dark:hover:bg-black/20 transition-all duration-300">
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Popular Activities</h4>
                      <div className="flex flex-wrap gap-2">
                        {destination.activities.map((activity: string, index: number) => (
                          <Badge
                            key={activity}
                            variant="secondary"
                            className="bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-500/30 hover:bg-blue-500/30 transition-all duration-200 cursor-pointer"
                            style={{ animationDelay: `${index * 0.1}s` }}
                          >
                            {activity}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Travel Info */}
                    <div className="bg-white/10 dark:bg-black/10 backdrop-blur-md rounded-xl p-6 border border-white/20 dark:border-white/10 hover:bg-white/20 dark:hover:bg-black/20 transition-all duration-300">
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Travel Information</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between hover:bg-white/10 dark:hover:bg-black/10 p-2 rounded-lg transition-all duration-200">
                          <span className="text-gray-600 dark:text-gray-300">Region</span>
                          <span className="text-gray-900 dark:text-white font-medium">{destination.region}</span>
                        </div>
                        <div className="flex justify-between hover:bg-white/10 dark:hover:bg-black/10 p-2 rounded-lg transition-all duration-200">
                          <span className="text-gray-600 dark:text-gray-300">Climate</span>
                          <span className="text-gray-900 dark:text-white font-medium">{destination.climate}</span>
                        </div>
                        <div className="flex justify-between hover:bg-white/10 dark:hover:bg-black/10 p-2 rounded-lg transition-all duration-200">
                          <span className="text-gray-600 dark:text-gray-300">Budget Level</span>
                          <span className="text-gray-900 dark:text-white font-medium capitalize">
                            {destination.budget}
                          </span>
                        </div>
                        <div className="flex justify-between hover:bg-white/10 dark:hover:bg-black/10 p-2 rounded-lg transition-all duration-200">
                          <span className="text-gray-600 dark:text-gray-300">Attractions</span>
                          <span className="text-gray-900 dark:text-white font-medium">
                            {destination.attractions} places
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>

              {/* Action Buttons */}
              <div className="flex gap-4 mt-8">
                <Button className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium rounded-xl hover:scale-105 transition-all duration-300">
                  Plan Your Trip
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 border-white/30 dark:border-white/20 text-gray-900 dark:text-white hover:bg-white/10 dark:hover:bg-black/10 rounded-xl bg-transparent hover:scale-105 transition-all duration-300"
                >
                  Save for Later
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
