"use client"

import { ThemeToggle } from "@/components/theme-toggle"
import { ArrowLeft, Search, ChevronDown, ChevronRight } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState } from "react"

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)

  const faqs = [
    {
      question: "How do I search for destinations?",
      answer:
        "Use the search bar on the homepage to enter a destination name, country, or activity. You can also use our advanced filters to narrow down results by region, budget, climate, and activities.",
    },
    {
      question: "How accurate is the weather information?",
      answer:
        "Our weather data is sourced from reliable meteorological services and updated in real-time. However, weather conditions can change rapidly, so we recommend checking local forecasts closer to your travel date.",
    },
    {
      question: "Can I save destinations for later?",
      answer:
        "Yes! Click the heart icon on any destination card or in the detailed view to save it to your favorites. You can access your saved destinations from your profile.",
    },
    {
      question: "How do I set up API keys?",
      answer:
        "Visit the API Setup page from the navigation menu. Follow the step-by-step guide to obtain and configure API keys for weather data, images, and attraction information.",
    },
    {
      question: "Is the app free to use?",
      answer:
        "Yes, Travel Explorer is completely free to use. Some advanced features may require API keys from third-party services, but basic functionality is always available.",
    },
    {
      question: "How often is destination information updated?",
      answer:
        "Destination information, attractions, and reviews are updated regularly. Weather data is refreshed every hour, and attraction details are updated weekly.",
    },
  ]

  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase()),
  )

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
                  Help Center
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
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">How can we help you?</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Find answers to common questions and get the most out of Travel Explorer.
            </p>
          </div>

          <div className="max-w-2xl mx-auto mb-12">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                placeholder="Search for help..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-12 bg-white/50 dark:bg-black/30 border-white/30 dark:border-white/20 backdrop-blur-sm rounded-xl"
              />
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Frequently Asked Questions</h3>
            {filteredFaqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white/10 dark:bg-black/10 backdrop-blur-lg rounded-2xl border border-white/20 dark:border-white/10 overflow-hidden"
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                  className="w-full p-6 text-left flex items-center justify-between hover:bg-white/5 dark:hover:bg-black/5 transition-colors"
                >
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white">{faq.question}</h4>
                  {expandedFaq === index ? (
                    <ChevronDown className="h-5 w-5 text-gray-500" />
                  ) : (
                    <ChevronRight className="h-5 w-5 text-gray-500" />
                  )}
                </button>
                {expandedFaq === index && (
                  <div className="px-6 pb-6">
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {filteredFaqs.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No results found</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Try different keywords or{" "}
                <Link href="/contact" className="text-blue-500 hover:underline">
                  contact us
                </Link>{" "}
                for personalized help.
              </p>
            </div>
          )}

          <div className="mt-16 text-center">
            <div className="bg-white/10 dark:bg-black/10 backdrop-blur-lg rounded-2xl border border-white/20 dark:border-white/10 p-8">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Still need help?</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Can't find what you're looking for? Our support team is here to help.
              </p>
              <Link href="/contact">
                <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
                  Contact Support
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
