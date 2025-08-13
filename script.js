// Global variables
const allDestinations = []
const filteredDestinations = []
let currentFilter = "all"

const API_CONFIG = {
  restCountries: "https://restcountries.com/v3.1",
  unsplash: {
    baseUrl: "https://api.unsplash.com",
    accessKey: "YOUR_UNSPLASH_ACCESS_KEY", // Users will need to replace this
  },
  openTripMap: {
    baseUrl: "https://api.opentripmap.com/0.1/en/places",
    apiKey: "YOUR_OPENTRIPMAP_API_KEY", // Users will need to replace this
  },
  openWeather: {
    baseUrl: "https://api.openweathermap.org/data/2.5",
    apiKey: "YOUR_OPENWEATHER_API_KEY", // Users will need to replace this
  },
  worldTime: "https://worldtimeapi.org/api/timezone",
}

const POPULAR_DESTINATIONS = [
  { name: "France", capital: "Paris", region: "Europe", code: "FR" },
  { name: "Japan", capital: "Tokyo", region: "Asia", code: "JP" },
  { name: "Italy", capital: "Rome", region: "Europe", code: "IT" },
  { name: "Thailand", capital: "Bangkok", region: "Asia", code: "TH" },
  { name: "United States", capital: "Washington, D.C.", region: "Americas", code: "US" },
  { name: "Brazil", capital: "Brasília", region: "Americas", code: "BR" },
  { name: "Australia", capital: "Canberra", region: "Oceania", code: "AU" },
  { name: "Egypt", capital: "Cairo", region: "Africa", code: "EG" },
  { name: "India", capital: "New Delhi", region: "Asia", code: "IN" },
  { name: "Spain", capital: "Madrid", region: "Europe", code: "ES" },
]

// DOM elements
const searchInput = document.getElementById("searchInput")
const clearSearchBtn = document.getElementById("clearSearch")
const filterTabs = document.querySelectorAll(".filter-tab")
const destinationsGrid = document.getElementById("destinationsGrid")
const loadingSpinner = document.getElementById("loadingSpinner")
const resultsTitle = document.getElementById("resultsTitle")
const resultsCount = document.getElementById("resultsCount")
const modalOverlay = document.getElementById("modalOverlay")
const modalContent = document.getElementById("modalContent")
const modalClose = document.getElementById("modalClose")

// Initialize the app
document.addEventListener("DOMContentLoaded", () => {
  initializeApp()
  setupEventListeners()
})

async function initializeApp() {
  showLoading()
  try {
    await loadPopularDestinations()
    hideLoading()
    renderDestinations()
  } catch (error) {
    console.error("Error initializing app:", error)
    hideLoading()
    showErrorMessage("Failed to load destinations. Please check your API keys and try again.")
  }
}

class APIService {
  static async fetchCountries(searchQuery = "") {
    try {
      const url = searchQuery
        ? `${API_CONFIG.restCountries}/name/${encodeURIComponent(searchQuery)}`
        : `${API_CONFIG.restCountries}/all`

      const response = await fetch(url)
      if (!response.ok) throw new Error("Countries API request failed")

      const countries = await response.json()
      return countries.slice(0, 20) // Limit results
    } catch (error) {
      console.error("Error fetching countries:", error)
      return []
    }
  }

  static async fetchCountryByCode(countryCode) {
    try {
      const response = await fetch(`${API_CONFIG.restCountries}/alpha/${countryCode}`)
      if (!response.ok) throw new Error("Country API request failed")

      const countries = await response.json()
      return countries[0]
    } catch (error) {
      console.error("Error fetching country by code:", error)
      return null
    }
  }

  static async fetchUnsplashImage(query, width = 400, height = 300) {
    try {
      if (API_CONFIG.unsplash.accessKey === "YOUR_UNSPLASH_ACCESS_KEY") {
        // Return placeholder if no API key
        return `/placeholder.svg?height=${height}&width=${width}&query=${encodeURIComponent(query)}`
      }

      const response = await fetch(
        `${API_CONFIG.unsplash.baseUrl}/search/photos?query=${encodeURIComponent(query)}&per_page=1&orientation=landscape`,
        {
          headers: {
            Authorization: `Client-ID ${API_CONFIG.unsplash.accessKey}`,
          },
        },
      )

      if (!response.ok) throw new Error("Unsplash API request failed")

      const data = await response.json()
      return (
        data.results[0]?.urls?.regular ||
        `/placeholder.svg?height=${height}&width=${width}&query=${encodeURIComponent(query)}`
      )
    } catch (error) {
      console.error("Error fetching Unsplash image:", error)
      return `/placeholder.svg?height=${height}&width=${width}&query=${encodeURIComponent(query)}`
    }
  }

  static async fetchAttractions(lat, lon, radius = 10000) {
    try {
      if (API_CONFIG.openTripMap.apiKey === "YOUR_OPENTRIPMAP_API_KEY") {
        return [] // Return empty array if no API key
      }

      const response = await fetch(
        `${API_CONFIG.openTripMap.baseUrl}/radius?radius=${radius}&lon=${lon}&lat=${lat}&limit=10&format=json&apikey=${API_CONFIG.openTripMap.apiKey}`,
      )

      if (!response.ok) throw new Error("OpenTripMap API request failed")

      const data = await response.json()
      return data.features || []
    } catch (error) {
      console.error("Error fetching attractions:", error)
      return []
    }
  }

  static async fetchWeather(lat, lon) {
    try {
      if (API_CONFIG.openWeather.apiKey === "YOUR_OPENWEATHER_API_KEY") {
        return { temp: "N/A", description: "API key required", icon: "01d" }
      }

      const response = await fetch(
        `${API_CONFIG.openWeather.baseUrl}/weather?lat=${lat}&lon=${lon}&appid=${API_CONFIG.openWeather.apiKey}&units=metric`,
      )

      if (!response.ok) throw new Error("Weather API request failed")

      const data = await response.json()
      return {
        temp: Math.round(data.main.temp),
        description: data.weather[0].description,
        icon: data.weather[0].icon,
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
      }
    } catch (error) {
      console.error("Error fetching weather:", error)
      return { temp: "N/A", description: "Weather unavailable", icon: "01d" }
    }
  }

  static async fetchLocalTime(timezone) {
    try {
      const response = await fetch(`${API_CONFIG.worldTime}/${timezone}`)
      if (!response.ok) throw new Error("World Time API request failed")

      const data = await response.json()
      return {
        datetime: new Date(data.datetime),
        timezone: data.timezone,
        utc_offset: data.utc_offset,
      }
    } catch (error) {
      console.error("Error fetching local time:", error)
      return {
        datetime: new Date(),
        timezone: "UTC",
        utc_offset: "+00:00",
      }
    }
  }
}

async function loadPopularDestinations() {
  const destinations = []

  for (const dest of POPULAR_DESTINATIONS) {
    try {
      const country = await APIService.fetchCountryByCode(dest.code)
      if (country) {
        const imageUrl = await APIService.fetchUnsplashImage(`${dest.name} ${dest.capital} travel destination`)

        const destination = {
          id: dest.code,
          name: dest.name,
          capital: dest.capital,
          region: dest.region.toLowerCase(),
          flag: country.flags?.svg || country.flags?.png,
          population: country.population,
          languages: Object.values(country.languages || {}).join(", "),
          currencies: Object.values(country.currencies || {})
            .map((c) => c.name)
            .join(", "),
          latlng: country.latlng,
          timezones: country.timezones,
          imageUrl: imageUrl,
          description: `Discover the beauty and culture of ${dest.name}, with its capital city ${dest.capital} offering incredible experiences for travelers.`,
        }

        destinations.push(destination)
      }
    } catch (error) {
      console.error(`Error loading destination ${dest.name}:`, error)
    }
  }

  allDestinations.push(...destinations)
  filteredDestinations.push(...destinations)
}

function setupEventListeners() {
  // Search input
  searchInput.addEventListener("input", handleSearch)

  // Clear search button
  clearSearchBtn.addEventListener("click", clearSearch)

  // Filter tabs
  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => handleFilterChange(tab.dataset.filter))
  })

  // Modal events
  modalClose.addEventListener("click", closeModal)
  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) closeModal()
  })

  // Escape key to close modal
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal()
  })
}

function handleSearch() {
  const query = searchInput.value.trim()

  // Show/hide clear button
  if (query) {
    clearSearchBtn.classList.add("visible")
  } else {
    clearSearchBtn.classList.remove("visible")
  }

  // Filter destinations based on search query
  filterDestinations()
}

function clearSearch() {
  searchInput.value = ""
  clearSearchBtn.classList.remove("visible")
  filterDestinations()
}

function handleFilterChange(filter) {
  // Update active tab
  filterTabs.forEach((tab) => tab.classList.remove("active"))
  document.querySelector(`[data-filter="${filter}"]`).classList.add("active")

  currentFilter = filter
  filterDestinations()
}

function filterDestinations() {
  const query = searchInput.value.toLowerCase().trim()

  let filtered = [...allDestinations]

  // Apply region filter
  if (currentFilter !== "all") {
    if (currentFilter === "popular") {
      // Keep all destinations for popular filter
    } else {
      filtered = filtered.filter((dest) => dest.region === currentFilter)
    }
  }

  // Apply search filter
  if (query) {
    filtered = filtered.filter(
      (dest) =>
        dest.name.toLowerCase().includes(query) ||
        dest.capital.toLowerCase().includes(query) ||
        dest.region.toLowerCase().includes(query),
    )
  }

  filteredDestinations.length = 0
  filteredDestinations.push(...filtered)

  updateResultsDisplay()
  renderDestinations()
}

function showLoading() {
  loadingSpinner.classList.add("visible")
  destinationsGrid.style.display = "none"
}

function hideLoading() {
  loadingSpinner.classList.remove("visible")
  destinationsGrid.style.display = "grid"
}

function updateResultsDisplay() {
  const count = filteredDestinations.length
  resultsCount.textContent = count > 0 ? `${count} destinations found` : ""

  if (searchInput.value.trim()) {
    resultsTitle.textContent = "Search Results"
  } else {
    resultsTitle.textContent =
      currentFilter === "all" ? "Featured Destinations" : currentFilter.charAt(0).toUpperCase() + currentFilter.slice(1)
  }
}

function renderDestinations() {
  if (filteredDestinations.length === 0) {
    destinationsGrid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 2rem; color: white;">
        <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;"></i>
        <h3 style="margin-bottom: 1rem; opacity: 0.8;">No destinations found</h3>
        <p style="opacity: 0.6;">Try adjusting your search or filter criteria</p>
      </div>
    `
    return
  }

  const destinationsHTML = filteredDestinations
    .map(
      (dest) => `
    <div class="destination-card" onclick="openModal('${dest.id}')">
      <img src="${dest.imageUrl}" alt="${dest.name}" class="card-image" loading="lazy">
      <div class="card-content">
        <h3 class="card-title">${dest.name}</h3>
        <p class="card-subtitle">${dest.capital} • ${dest.region.charAt(0).toUpperCase() + dest.region.slice(1)}</p>
        <p class="card-description">${dest.description}</p>
        <div class="card-stats">
          <div class="stat">
            <i class="fas fa-users"></i>
            <span>${formatNumber(dest.population)}</span>
          </div>
          <div class="stat">
            <i class="fas fa-language"></i>
            <span>${dest.languages.split(",")[0]}</span>
          </div>
          <div class="stat">
            <i class="fas fa-coins"></i>
            <span>${dest.currencies.split(",")[0]}</span>
          </div>
        </div>
      </div>
    </div>
  `,
    )
    .join("")

  destinationsGrid.innerHTML = destinationsHTML
}

function formatNumber(num) {
  if (num >= 1000000000) {
    return (num / 1000000000).toFixed(1) + "B"
  }
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + "M"
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + "K"
  }
  return num.toString()
}

function showErrorMessage(message) {
  destinationsGrid.innerHTML = `
    <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 2rem; color: white;">
      <i class="fas fa-exclamation-triangle" style="font-size: 3rem; margin-bottom: 1rem; color: #fed7d7;"></i>
      <h3 style="margin-bottom: 1rem; color: #fed7d7;">Error Loading Destinations</h3>
      <p style="opacity: 0.8; max-width: 500px; margin: 0 auto;">${message}</p>
      <button onclick="location.reload()" style="margin-top: 2rem; padding: 0.75rem 1.5rem; background: rgba(255,255,255,0.2); border: none; border-radius: 25px; color: white; cursor: pointer;">
        Try Again
      </button>
    </div>
  `
}

async function openModal(destinationId) {
  const destination = allDestinations.find((dest) => dest.id === destinationId)
  if (!destination) return

  // Show loading state in modal
  modalContent.innerHTML = `
    <div style="text-align: center; padding: 4rem 2rem;">
      <div class="spinner" style="margin: 0 auto 2rem;"></div>
      <h2 style="margin-bottom: 1rem; color: #2d3748;">Loading ${destination.name}...</h2>
      <p style="color: #718096;">Fetching live data from multiple APIs...</p>
    </div>
  `

  modalOverlay.classList.add("visible")
  document.body.style.overflow = "hidden"

  try {
    // Fetch live data
    const [weather, timeData, attractions] = await Promise.all([
      destination.latlng ? APIService.fetchWeather(destination.latlng[0], destination.latlng[1]) : null,
      destination.timezones?.[0] ? APIService.fetchLocalTime(destination.timezones[0]) : null,
      destination.latlng ? APIService.fetchAttractions(destination.latlng[0], destination.latlng[1]) : [],
    ])

    // Render detailed modal content
    modalContent.innerHTML = `
      <div style="max-width: 800px;">
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 2rem;">
          <div>
            <img src="${destination.imageUrl}" alt="${destination.name}" style="width: 100%; height: 250px; object-fit: cover; border-radius: 15px;">
          </div>
          <div>
            <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 1rem;">
              <img src="${destination.flag}" alt="${destination.name} flag" style="width: 40px; height: auto; border-radius: 4px;">
              <h2 style="color: #2d3748; margin: 0;">${destination.name}</h2>
            </div>
            <p style="color: #718096; margin-bottom: 1rem; font-size: 1.1rem;">${destination.capital} • ${destination.region.charAt(0).toUpperCase() + destination.region.slice(1)}</p>
            <p style="color: #4a5568; line-height: 1.6; margin-bottom: 1.5rem;">${destination.description}</p>
            
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
              <div style="padding: 1rem; background: #f7fafc; border-radius: 10px;">
                <h4 style="color: #4a5568; margin-bottom: 0.5rem; font-size: 0.9rem; text-transform: uppercase; letter-spacing: 0.5px;">Population</h4>
                <p style="color: #2d3748; font-weight: 600; font-size: 1.1rem;">${formatNumber(destination.population)}</p>
              </div>
              <div style="padding: 1rem; background: #f7fafc; border-radius: 10px;">
                <h4 style="color: #4a5568; margin-bottom: 0.5rem; font-size: 0.9rem; text-transform: uppercase; letter-spacing: 0.5px;">Languages</h4>
                <p style="color: #2d3748; font-weight: 600; font-size: 1.1rem;">${destination.languages}</p>
              </div>
            </div>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem; margin-bottom: 2rem;">
          ${
            weather
              ? `
            <div style="padding: 1.5rem; background: linear-gradient(135deg, #667eea, #764ba2); border-radius: 15px; color: white;">
              <h3 style="margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                <i class="fas fa-cloud-sun"></i>
                Current Weather
              </h3>
              <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 1rem;">
                <img src="https://openweathermap.org/img/wn/${weather.icon}@2x.png" alt="Weather" style="width: 60px; height: 60px;">
                <div>
                  <div style="font-size: 2rem; font-weight: bold;">${weather.temp}°C</div>
                  <div style="opacity: 0.9; text-transform: capitalize;">${weather.description}</div>
                </div>
              </div>
              ${
                weather.humidity
                  ? `
                <div style="display: flex; justify-content: space-between; font-size: 0.9rem; opacity: 0.9;">
                  <span>Humidity: ${weather.humidity}%</span>
                  <span>Wind: ${weather.windSpeed} m/s</span>
                </div>
              `
                  : ""
              }
            </div>
          `
              : ""
          }

          ${
            timeData
              ? `
            <div style="padding: 1.5rem; background: linear-gradient(135deg, #48bb78, #38a169); border-radius: 15px; color: white;">
              <h3 style="margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                <i class="fas fa-clock"></i>
                Local Time
              </h3>
              <div style="font-size: 1.8rem; font-weight: bold; margin-bottom: 0.5rem;">
                ${timeData.datetime.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </div>
              <div style="opacity: 0.9; font-size: 0.9rem;">
                ${timeData.datetime.toLocaleDateString([], { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
              </div>
              <div style="opacity: 0.8; font-size: 0.8rem; margin-top: 0.5rem;">
                ${timeData.timezone} (${timeData.utc_offset})
              </div>
            </div>
          `
              : ""
          }
        </div>

        ${
          attractions.length > 0
            ? `
          <div style="margin-bottom: 2rem;">
            <h3 style="color: #2d3748; margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
              <i class="fas fa-map-marker-alt"></i>
              Popular Attractions
            </h3>
            <div style="display: grid; gap: 1rem;">
              ${attractions
                .slice(0, 5)
                .map(
                  (attraction) => `
                <div style="padding: 1rem; background: #f7fafc; border-radius: 10px; display: flex; justify-content: space-between; align-items: center;">
                  <div>
                    <h4 style="color: #2d3748; margin-bottom: 0.25rem;">${attraction.properties.name || "Attraction"}</h4>
                    <p style="color: #718096; font-size: 0.9rem;">${attraction.properties.kinds || "Tourist attraction"}</p>
                  </div>
                  <i class="fas fa-external-link-alt" style="color: #a0aec0;"></i>
                </div>
              `,
                )
                .join("")}
            </div>
          </div>
        `
            : ""
        }
      </div>
    `
  } catch (error) {
    console.error("Error loading modal data:", error)
    modalContent.innerHTML = `
      <div style="text-align: center; padding: 2rem;">
        <i class="fas fa-exclamation-triangle" style="font-size: 2rem; color: #e53e3e; margin-bottom: 1rem;"></i>
        <h2 style="margin-bottom: 1rem; color: #2d3748;">Error Loading Details</h2>
        <p style="color: #718096;">Unable to fetch live data. Please try again later.</p>
      </div>
    `
  }
}

function closeModal() {
  modalOverlay.classList.remove("visible")
  document.body.style.overflow = "auto"
}
