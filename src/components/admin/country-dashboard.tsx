"use client"

import { useState, useEffect } from "react"
import { DashboardHeader } from "./dashboard-header"
import { OverviewStats } from "./overview-stats"
import { CountriesTable } from "./countries-table"
import { AnalyticsCharts } from "./analytics-charts"
import { CountryComparison } from "./country-comparison"
import { Country } from "@/types/country"

export function CountryDashboard() {
  const [activeTab, setActiveTab] = useState("overview")
  const [countries, setCountries] = useState<Country[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedRegion, setSelectedRegion] = useState("all")
  const [sortBy, setSortBy] = useState("name")

  useEffect(() => {
    fetchCountries()
  }, [])

  const fetchCountries = async () => {
    try {
      setLoading(true)
      const response = await fetch("https://restcountries.com/v3.1/all")
      const data = await response.json()

      // Prevent map errors
      setCountries(Array.isArray(data) ? data : [])
      setError(null)
    } catch (err) {
      setError("Failed to fetch countries")
      console.error("[v0] Error fetching countries:", err)
    } finally {
      setLoading(false)
    }
  }

  const getFilteredCountries = () => {
    let filtered = Array.isArray(countries) ? countries : []

    // Search filter
    if (searchQuery.trim()) {
      filtered = filtered.filter((c) =>
        c.name?.common?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Region filter
    if (selectedRegion !== "all") {
      filtered = filtered.filter((c) => c.region === selectedRegion)
    }

    // Sort
    const sorted = [...filtered]
    if (sortBy === "population") {
      sorted.sort((a, b) => (b.population || 0) - (a.population || 0))
    } else if (sortBy === "area") {
      sorted.sort((a, b) => (b.area || 0) - (a.area || 0))
    } else {
      sorted.sort((a, b) =>
        (a.name?.common || "").localeCompare(b.name?.common || "")
      )
    }

    return sorted
  }

  const filteredCountries = getFilteredCountries()

  if (loading) {
    return (
      <div className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-slate-300">Loading countries data...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-400 mb-4">{error}</p>
          <button
            onClick={fetchCountries}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900">
      <DashboardHeader activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === "overview" && <OverviewStats countries={countries} />}

        {activeTab === "countries" && (
          <CountriesTable
            countries={countries}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedRegion={selectedRegion}
            setSelectedRegion={setSelectedRegion}
            sortBy={sortBy}
            setSortBy={setSortBy}
            filteredCountries={filteredCountries}
          />
        )}

        {activeTab === "analytics" && (
          <AnalyticsCharts
            countries={filteredCountries}
            allCountries={countries}
            searchQuery={searchQuery}
            selectedRegion={selectedRegion}
            sortBy={sortBy}
          />
        )}

        {activeTab === "compare" && (
          <CountryComparison countries={countries} />
        )}
      </div>
    </div>
  )
}
