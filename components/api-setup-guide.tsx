"use client"

import { useState } from "react"
import { AlertCircle, CheckCircle, Copy, ExternalLink, Key } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"

export function ApiSetupGuide() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  const copyToClipboard = (text: string, keyName: string) => {
    navigator.clipboard.writeText(text)
    setCopiedKey(keyName)
    setTimeout(() => setCopiedKey(null), 2000)
  }

  const apiServices = [
    {
      name: "OpenWeatherMap",
      description: "Live weather data and forecasts",
      envVar: "NEXT_PUBLIC_OPENWEATHER_API_KEY",
      url: "https://openweathermap.org/api",
      free: true,
      required: true,
      setup: [
        "Sign up at openweathermap.org",
        "Go to API Keys section",
        "Copy your API key",
        "Add to environment variables",
      ],
    },
    {
      name: "Unsplash",
      description: "High-quality destination images",
      envVar: "NEXT_PUBLIC_UNSPLASH_ACCESS_KEY",
      url: "https://unsplash.com/developers",
      free: true,
      required: false,
      setup: [
        "Create Unsplash developer account",
        "Create a new application",
        "Copy Access Key",
        "Add to environment variables",
      ],
    },
    {
      name: "OpenTripMap",
      description: "Tourist attractions and points of interest",
      envVar: "NEXT_PUBLIC_OPENTRIPMAP_API_KEY",
      url: "https://opentripmap.io/docs",
      free: true,
      required: false,
      setup: [
        "Register at opentripmap.io",
        "Get your API key from dashboard",
        "Copy the API key",
        "Add to environment variables",
      ],
    },
  ]

  const hasAllKeys =
    typeof window !== "undefined" && apiServices.every((service) => !service.required || process.env[service.envVar])

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white/10 dark:bg-black/10 backdrop-blur-lg rounded-2xl border border-white/20 dark:border-white/10">
      <div className="flex items-center gap-3 mb-6">
        <Key className="h-6 w-6 text-blue-500" />
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">API Setup Guide</h2>
        {hasAllKeys ? (
          <Badge className="bg-green-500/20 text-green-700 dark:text-green-300 border-green-500/30">
            <CheckCircle className="h-3 w-3 mr-1" />
            Ready
          </Badge>
        ) : (
          <Badge className="bg-orange-500/20 text-orange-700 dark:text-orange-300 border-orange-500/30">
            <AlertCircle className="h-3 w-3 mr-1" />
            Setup Required
          </Badge>
        )}
      </div>

      <Alert className="mb-6 bg-blue-500/10 border-blue-500/20">
        <AlertCircle className="h-4 w-4" />
        <AlertDescription className="text-gray-700 dark:text-gray-300">
          To enable live data features, you'll need to set up API keys for external services. The app works with demo
          data without keys, but real API integration provides the best experience.
        </AlertDescription>
      </Alert>

      <div className="space-y-6">
        {apiServices.map((service) => (
          <div
            key={service.name}
            className="bg-white/5 dark:bg-black/5 rounded-xl p-6 border border-white/10 dark:border-white/5"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{service.name}</h3>
                  {service.free && (
                    <Badge
                      variant="secondary"
                      className="bg-green-500/20 text-green-700 dark:text-green-300 border-green-500/30"
                    >
                      Free
                    </Badge>
                  )}
                  {service.required && (
                    <Badge
                      variant="secondary"
                      className="bg-red-500/20 text-red-700 dark:text-red-300 border-red-500/30"
                    >
                      Required
                    </Badge>
                  )}
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-3">{service.description}</p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.open(service.url, "_blank")}
                className="bg-transparent border-white/30 dark:border-white/20 text-gray-900 dark:text-white hover:bg-white/10 dark:hover:bg-black/10"
              >
                <ExternalLink className="h-4 w-4 mr-1" />
                Get API Key
              </Button>
            </div>

            <div className="mb-4">
              <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">Setup Steps:</h4>
              <ol className="list-decimal list-inside space-y-1 text-sm text-gray-600 dark:text-gray-300">
                {service.setup.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ol>
            </div>

            <div className="bg-gray-900 dark:bg-gray-800 rounded-lg p-3">
              <div className="flex items-center justify-between">
                <code className="text-green-400 text-sm font-mono">{service.envVar}=your_api_key_here</code>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => copyToClipboard(service.envVar, service.name)}
                  className="h-8 px-2 text-gray-400 hover:text-white"
                >
                  {copiedKey === service.name ? <CheckCircle className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 p-4 bg-gray-900 dark:bg-gray-800 rounded-lg">
        <h4 className="text-sm font-medium text-white mb-2">Environment Variables (.env.local):</h4>
        <div className="space-y-1">
          {apiServices.map((service) => (
            <div key={service.name} className="flex items-center justify-between">
              <code className="text-green-400 text-sm font-mono">{service.envVar}=your_key_here</code>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => copyToClipboard(`${service.envVar}=your_key_here`, `env-${service.name}`)}
                className="h-6 px-2 text-gray-400 hover:text-white"
              >
                {copiedKey === `env-${service.name}` ? (
                  <CheckCircle className="h-3 w-3" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
              </Button>
            </div>
          ))}
        </div>
      </div>

      <Alert className="mt-6 bg-yellow-500/10 border-yellow-500/20">
        <AlertCircle className="h-4 w-4" />
        <AlertDescription className="text-gray-700 dark:text-gray-300">
          <strong>Note:</strong> After adding environment variables, restart your development server for changes to take
          effect. The app will automatically detect available API keys and enable corresponding features.
        </AlertDescription>
      </Alert>
    </div>
  )
}
