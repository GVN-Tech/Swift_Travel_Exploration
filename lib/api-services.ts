// API service classes for external data integration

export interface CountryData {
  name: {
    common: string
    official: string
  }
  capital?: string[]
  region: string
  subregion?: string
  population: number
  area: number
  flags: {
    png: string
    svg: string
  }
  currencies?: Record<string, { name: string; symbol: string }>
  languages?: Record<string, string>
  timezones: string[]
  latlng: [number, number]
}

export interface WeatherData {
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

export interface Attraction {
  id: string
  name: string
  type: string
  rating: number
  distance: string
  image: string
  description: string
  coordinates: [number, number]
}

export interface UnsplashImage {
  id: string
  urls: {
    regular: string
    small: string
    thumb: string
  }
  alt_description: string
  user: {
    name: string
  }
}

// REST Countries API Service
export class CountriesService {
  private baseUrl = "https://restcountries.com/v3.1"

  async getAllCountries(): Promise<CountryData[]> {
    try {
      const response = await fetch(
        `${this.baseUrl}/all?fields=name,capital,region,subregion,population,area,flags,currencies,languages,timezones,latlng`,
      )
      if (!response.ok) throw new Error("Failed to fetch countries")
      return await response.json()
    } catch (error) {
      console.error("Countries API error:", error)
      return []
    }
  }

  async getCountryByName(name: string): Promise<CountryData | null> {
    try {
      const response = await fetch(
        `${this.baseUrl}/name/${encodeURIComponent(name)}?fields=name,capital,region,subregion,population,area,flags,currencies,languages,timezones,latlng`,
      )
      if (!response.ok) throw new Error("Country not found")
      const data = await response.json()
      return data[0] || null
    } catch (error) {
      console.error("Country lookup error:", error)
      return null
    }
  }

  async getCountriesByRegion(region: string): Promise<CountryData[]> {
    try {
      const response = await fetch(
        `${this.baseUrl}/region/${encodeURIComponent(region)}?fields=name,capital,region,subregion,population,area,flags,currencies,languages,timezones,latlng`,
      )
      if (!response.ok) throw new Error("Failed to fetch countries by region")
      return await response.json()
    } catch (error) {
      console.error("Countries by region error:", error)
      return []
    }
  }
}

// Unsplash API Service
export class UnsplashService {
  private baseUrl = "https://api.unsplash.com"
  private accessKey = process.env.NEXT_PUBLIC_UNSPLASH_ACCESS_KEY || "demo-key"

  async searchPhotos(query: string, count = 10): Promise<UnsplashImage[]> {
    try {
      const response = await fetch(
        `${this.baseUrl}/search/photos?query=${encodeURIComponent(query)}&per_page=${count}&client_id=${this.accessKey}`,
      )
      if (!response.ok) throw new Error("Failed to fetch images")
      const data = await response.json()
      return data.results || []
    } catch (error) {
      console.error("Unsplash API error:", error)
      return []
    }
  }

  async getDestinationImages(destination: string): Promise<string[]> {
    const images = await this.searchPhotos(`${destination} travel destination`, 4)
    return images.map((img) => img.urls.regular)
  }
}

// OpenWeatherMap API Service
export class WeatherService {
  private baseUrl = "https://api.openweathermap.org/data/2.5"
  private apiKey = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY || "demo-key"

  async getCurrentWeather(lat: number, lon: number): Promise<WeatherData["current"] | null> {
    try {
      const response = await fetch(`${this.baseUrl}/weather?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric`)
      if (!response.ok) throw new Error("Failed to fetch weather")
      const data = await response.json()

      return {
        temperature: Math.round(data.main.temp),
        condition: data.weather[0].description,
        humidity: data.main.humidity,
        windSpeed: Math.round(data.wind.speed * 3.6), // Convert m/s to km/h
        visibility: Math.round(data.visibility / 1000), // Convert m to km
        uvIndex: 0, // UV index requires separate API call
        icon: data.weather[0].icon,
      }
    } catch (error) {
      console.error("Weather API error:", error)
      return null
    }
  }

  async getForecast(lat: number, lon: number): Promise<WeatherData["forecast"]> {
    try {
      const response = await fetch(`${this.baseUrl}/forecast?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric`)
      if (!response.ok) throw new Error("Failed to fetch forecast")
      const data = await response.json()

      // Group by day and get daily highs/lows
      const dailyData: Record<string, any> = {}
      data.list.forEach((item: any) => {
        const date = new Date(item.dt * 1000)
        const day = date.toLocaleDateString("en-US", { weekday: "short" })

        if (!dailyData[day]) {
          dailyData[day] = {
            day,
            high: item.main.temp_max,
            low: item.main.temp_min,
            condition: item.weather[0].description,
            icon: item.weather[0].icon,
          }
        } else {
          dailyData[day].high = Math.max(dailyData[day].high, item.main.temp_max)
          dailyData[day].low = Math.min(dailyData[day].low, item.main.temp_min)
        }
      })

      return Object.values(dailyData)
        .slice(0, 5)
        .map((day: any) => ({
          ...day,
          high: Math.round(day.high),
          low: Math.round(day.low),
        }))
    } catch (error) {
      console.error("Forecast API error:", error)
      return []
    }
  }

  async getWeatherData(lat: number, lon: number): Promise<WeatherData | null> {
    try {
      const [current, forecast] = await Promise.all([this.getCurrentWeather(lat, lon), this.getForecast(lat, lon)])

      if (!current) return null

      return { current, forecast }
    } catch (error) {
      console.error("Weather data error:", error)
      return null
    }
  }
}

// OpenTripMap API Service
export class AttractionsService {
  private baseUrl = "https://api.opentripmap.com/0.1/en/places"
  private apiKey = process.env.NEXT_PUBLIC_OPENTRIPMAP_API_KEY || "demo-key"

  async getNearbyAttractions(lat: number, lon: number, radius = 10000): Promise<Attraction[]> {
    try {
      // Get list of attractions
      const response = await fetch(
        `${this.baseUrl}/radius?radius=${radius}&lat=${lat}&lon=${lon}&kinds=interesting_places&format=json&limit=20&apikey=${this.apiKey}`,
      )
      if (!response.ok) throw new Error("Failed to fetch attractions")
      const data = await response.json()

      // Get detailed info for each attraction
      const attractions = await Promise.all(
        data.slice(0, 10).map(async (item: any) => {
          try {
            const detailResponse = await fetch(`${this.baseUrl}/xid/${item.xid}?apikey=${this.apiKey}`)
            const details = detailResponse.ok ? await detailResponse.json() : {}

            return {
              id: item.xid,
              name: item.name || "Unnamed Attraction",
              type: this.formatKinds(item.kinds),
              rating: Math.random() * 2 + 3, // Mock rating since API doesn't provide
              distance: this.calculateDistance(lat, lon, item.point.lat, item.point.lon),
              image:
                details.preview?.source || `/placeholder.svg?height=200&width=300&query=${item.name || "attraction"}`,
              description:
                details.wikipedia_extracts?.text?.slice(0, 150) + "..." || "A popular local attraction worth visiting.",
              coordinates: [item.point.lat, item.point.lon] as [number, number],
            }
          } catch (error) {
            console.error("Attraction details error:", error)
            return {
              id: item.xid,
              name: item.name || "Unnamed Attraction",
              type: "Attraction",
              rating: 4.0,
              distance: "1.0 km",
              image: `/placeholder.svg?height=200&width=300&query=attraction`,
              description: "A popular local attraction worth visiting.",
              coordinates: [item.point.lat, item.point.lon] as [number, number],
            }
          }
        }),
      )

      return attractions.filter((attraction) => attraction.name !== "Unnamed Attraction")
    } catch (error) {
      console.error("Attractions API error:", error)
      return []
    }
  }

  private formatKinds(kinds: string): string {
    const kindMap: Record<string, string> = {
      museums: "Museum",
      churches: "Religious Site",
      monuments_and_memorials: "Monument",
      natural: "Natural Wonder",
      historic: "Historical Site",
      cultural: "Cultural Experience",
      architecture: "Architecture",
      other: "Attraction",
    }

    const mainKind = kinds.split(",")[0]
    return kindMap[mainKind] || "Attraction"
  }

  private calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): string {
    const R = 6371 // Earth's radius in km
    const dLat = ((lat2 - lat1) * Math.PI) / 180
    const dLon = ((lon2 - lon1) * Math.PI) / 180
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2)
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
    const distance = R * c
    return `${distance.toFixed(1)} km`
  }
}

// World Time API Service
export class TimeService {
  private baseUrl = "https://worldtimeapi.org/api"

  async getTimeByCoordinates(lat: number, lon: number): Promise<string> {
    try {
      // First try to get timezone by coordinates (this endpoint might not always work)
      const response = await fetch(`${this.baseUrl}/ip`)
      if (!response.ok) throw new Error("Failed to fetch time")
      const data = await response.json()

      const time = new Date(data.datetime)
      return time.toLocaleTimeString("en-US", {
        hour12: false,
        hour: "2-digit",
        minute: "2-digit",
      })
    } catch (error) {
      console.error("Time API error:", error)
      // Fallback to local time
      return new Date().toLocaleTimeString("en-US", {
        hour12: false,
        hour: "2-digit",
        minute: "2-digit",
      })
    }
  }

  async getTimeByTimezone(timezone: string): Promise<string> {
    try {
      const response = await fetch(`${this.baseUrl}/timezone/${encodeURIComponent(timezone)}`)
      if (!response.ok) throw new Error("Failed to fetch time for timezone")
      const data = await response.json()

      const time = new Date(data.datetime)
      return time.toLocaleTimeString("en-US", {
        hour12: false,
        hour: "2-digit",
        minute: "2-digit",
      })
    } catch (error) {
      console.error("Timezone API error:", error)
      return new Date().toLocaleTimeString("en-US", {
        hour12: false,
        hour: "2-digit",
        minute: "2-digit",
      })
    }
  }
}

// Main API service that combines all services
export class TravelApiService {
  public countries = new CountriesService()
  public images = new UnsplashService()
  public weather = new WeatherService()
  public attractions = new AttractionsService()
  public time = new TimeService()

  async getDestinationData(countryName: string) {
    try {
      const country = await this.countries.getCountryByName(countryName)
      if (!country) return null

      const [lat, lon] = country.latlng
      const [weatherData, attractions, images, localTime] = await Promise.all([
        this.weather.getWeatherData(lat, lon),
        this.attractions.getNearbyAttractions(lat, lon),
        this.images.getDestinationImages(countryName),
        this.time.getTimeByTimezone(country.timezones[0]),
      ])

      return {
        country,
        weather: weatherData,
        attractions,
        images,
        localTime,
        coordinates: [lat, lon] as [number, number],
      }
    } catch (error) {
      console.error("Destination data error:", error)
      return null
    }
  }
}

// Export singleton instance
export const travelApi = new TravelApiService()
