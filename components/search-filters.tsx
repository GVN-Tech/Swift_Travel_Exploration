"use client"

import { useState } from "react"
import { Search, Filter, X, Globe, Mountain, BeanIcon as Beach, Building, TreePine } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

interface SearchFiltersProps {
  onSearchChange: (query: string) => void
  onFiltersChange: (filters: FilterState) => void
}

interface FilterState {
  regions: string[]
  activities: string[]
  budget: string
  climate: string[]
}

const regions = [
  { id: "europe", name: "Europe", icon: Building },
  { id: "asia", name: "Asia", icon: Mountain },
  { id: "americas", name: "Americas", icon: TreePine },
  { id: "africa", name: "Africa", icon: Globe },
  { id: "oceania", name: "Oceania", icon: Beach },
]

const activities = ["Adventure", "Culture", "Relaxation", "Food & Drink", "Nature", "History", "Nightlife", "Shopping"]

const budgetRanges = [
  { id: "budget", name: "Budget ($0-50/day)" },
  { id: "mid", name: "Mid-range ($50-150/day)" },
  { id: "luxury", name: "Luxury ($150+/day)" },
]

const climates = ["Tropical", "Temperate", "Arid", "Continental", "Polar"]

export function SearchFilters({ onSearchChange, onFiltersChange }: SearchFiltersProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState<FilterState>({
    regions: [],
    activities: [],
    budget: "",
    climate: [],
  })

  const handleSearchChange = (value: string) => {
    setSearchQuery(value)
    onSearchChange(value)
  }

  const updateFilters = (newFilters: Partial<FilterState>) => {
    const updatedFilters = { ...filters, ...newFilters }
    setFilters(updatedFilters)
    onFiltersChange(updatedFilters)
  }

  const toggleArrayFilter = (
    category: keyof Pick<FilterState, "regions" | "activities" | "climate">,
    value: string,
  ) => {
    const currentArray = filters[category]
    const newArray = currentArray.includes(value)
      ? currentArray.filter((item) => item !== value)
      : [...currentArray, value]
    updateFilters({ [category]: newArray })
  }

  const clearAllFilters = () => {
    const clearedFilters = {
      regions: [],
      activities: [],
      budget: "",
      climate: [],
    }
    setFilters(clearedFilters)
    onFiltersChange(clearedFilters)
  }

  const activeFiltersCount =
    filters.regions.length + filters.activities.length + filters.climate.length + (filters.budget ? 1 : 0)

  return (
    <div className="w-full max-w-6xl mx-auto mb-8">
      {/* Search Bar */}
      <div className="relative mb-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
          <Input
            placeholder="Search destinations, countries, or cities..."
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="pl-12 pr-16 h-14 bg-white/90 dark:bg-gray-900/90 backdrop-blur-lg border-white/50 dark:border-gray-700/50 rounded-2xl text-lg text-gray-900 dark:text-white placeholder:text-gray-600 dark:placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500/50 focus:bg-white dark:focus:bg-gray-900 transition-all duration-300 shadow-lg"
          />
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowFilters(!showFilters)}
            className={`absolute right-2 top-1/2 transform -translate-y-1/2 h-10 px-3 rounded-xl transition-all duration-300 ${
              showFilters
                ? "bg-blue-500 text-white"
                : "bg-white/20 dark:bg-black/20 hover:bg-white/30 dark:hover:bg-black/30"
            }`}
          >
            <Filter className="h-4 w-4 mr-1" />
            {activeFiltersCount > 0 && (
              <Badge variant="secondary" className="ml-1 h-5 w-5 p-0 text-xs">
                {activeFiltersCount}
              </Badge>
            )}
          </Button>
        </div>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="bg-white/10 dark:bg-black/10 backdrop-blur-lg rounded-2xl border border-white/20 dark:border-white/10 p-6 mb-6 animate-fade-in">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Filters</h3>
            <div className="flex items-center gap-2">
              {activeFiltersCount > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearAllFilters}
                  className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                >
                  Clear all
                </Button>
              )}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowFilters(false)}
                className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Regions */}
            <div>
              <h4 className="font-medium text-gray-900 dark:text-white mb-3">Regions</h4>
              <div className="space-y-2">
                {regions.map((region) => {
                  const Icon = region.icon
                  return (
                    <button
                      key={region.id}
                      onClick={() => toggleArrayFilter("regions", region.id)}
                      className={`w-full flex items-center gap-2 p-2 rounded-lg transition-all duration-200 ${
                        filters.regions.includes(region.id)
                          ? "bg-blue-500 text-white"
                          : "bg-white/20 dark:bg-black/20 text-gray-700 dark:text-gray-300 hover:bg-white/30 dark:hover:bg-black/30"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span className="text-sm">{region.name}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Activities */}
            <div>
              <h4 className="font-medium text-gray-900 dark:text-white mb-3">Activities</h4>
              <div className="flex flex-wrap gap-2">
                {activities.map((activity) => (
                  <button
                    key={activity}
                    onClick={() => toggleArrayFilter("activities", activity)}
                    className={`px-3 py-1 rounded-full text-sm transition-all duration-200 ${
                      filters.activities.includes(activity)
                        ? "bg-purple-500 text-white"
                        : "bg-white/20 dark:bg-black/20 text-gray-700 dark:text-gray-300 hover:bg-white/30 dark:hover:bg-black/30"
                    }`}
                  >
                    {activity}
                  </button>
                ))}
              </div>
            </div>

            {/* Budget */}
            <div>
              <h4 className="font-medium text-gray-900 dark:text-white mb-3">Budget</h4>
              <div className="space-y-2">
                {budgetRanges.map((budget) => (
                  <button
                    key={budget.id}
                    onClick={() => updateFilters({ budget: filters.budget === budget.id ? "" : budget.id })}
                    className={`w-full text-left p-2 rounded-lg text-sm transition-all duration-200 ${
                      filters.budget === budget.id
                        ? "bg-green-500 text-white"
                        : "bg-white/20 dark:bg-black/20 text-gray-700 dark:text-gray-300 hover:bg-white/30 dark:hover:bg-black/30"
                    }`}
                  >
                    {budget.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Climate */}
            <div>
              <h4 className="font-medium text-gray-900 dark:text-white mb-3">Climate</h4>
              <div className="flex flex-wrap gap-2">
                {climates.map((climate) => (
                  <button
                    key={climate}
                    onClick={() => toggleArrayFilter("climate", climate)}
                    className={`px-3 py-1 rounded-full text-sm transition-all duration-200 ${
                      filters.climate.includes(climate)
                        ? "bg-orange-500 text-white"
                        : "bg-white/20 dark:bg-black/20 text-gray-700 dark:text-gray-300 hover:bg-white/30 dark:hover:bg-black/30"
                    }`}
                  >
                    {climate}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Active Filters Display */}
      {activeFiltersCount > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {filters.regions.map((region) => (
            <Badge
              key={region}
              variant="secondary"
              className="bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-500/30"
            >
              {regions.find((r) => r.id === region)?.name}
              <button
                onClick={() => toggleArrayFilter("regions", region)}
                className="ml-1 hover:bg-blue-500/30 rounded-full p-0.5"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
          {filters.activities.map((activity) => (
            <Badge
              key={activity}
              variant="secondary"
              className="bg-purple-500/20 text-purple-700 dark:text-purple-300 border-purple-500/30"
            >
              {activity}
              <button
                onClick={() => toggleArrayFilter("activities", activity)}
                className="ml-1 hover:bg-purple-500/30 rounded-full p-0.5"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
          {filters.budget && (
            <Badge
              variant="secondary"
              className="bg-green-500/20 text-green-700 dark:text-green-300 border-green-500/30"
            >
              {budgetRanges.find((b) => b.id === filters.budget)?.name}
              <button
                onClick={() => updateFilters({ budget: "" })}
                className="ml-1 hover:bg-green-500/30 rounded-full p-0.5"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          {filters.climate.map((climate) => (
            <Badge
              key={climate}
              variant="secondary"
              className="bg-orange-500/20 text-orange-700 dark:text-orange-300 border-orange-500/30"
            >
              {climate}
              <button
                onClick={() => toggleArrayFilter("climate", climate)}
                className="ml-1 hover:bg-orange-500/30 rounded-full p-0.5"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
        </div>
      )}
    </div>
  )
}
