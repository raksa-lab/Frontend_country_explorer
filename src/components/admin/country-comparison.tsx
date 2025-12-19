"use client"

import { useState, useMemo } from "react"
import { Country } from "@/types/country"

interface ComparisonData {
  label: string
  country1: string
  country2: string
  value1?: number
  value2?: number
}

export function CountryComparison({ countries }: { countries: Country[] }) {
  const [selectedCountries, setSelectedCountries] = useState<(Country | null)[]>([null, null])

  const countriesList = Array.isArray(countries) ? countries : []

  const handleSelectCountry = (index: number, country: Country | null) => {
    const newSelected = [...selectedCountries]
    newSelected[index] = country
    setSelectedCountries(newSelected)
  }

  const comparisonData = useMemo<ComparisonData[] | null>(() => {
    if (!selectedCountries[0] || !selectedCountries[1]) return null

    const c1 = selectedCountries[0]
    const c2 = selectedCountries[1]

    return [
      {
        label: "Population",
        country1: ((c1.population || 0) / 1e6).toFixed(1) + "M",
        country2: ((c2.population || 0) / 1e6).toFixed(1) + "M",
        value1: c1.population,
        value2: c2.population,
      },
      {
        label: "Area (km²)",
        country1: ((c1.area || 0) / 1e6).toFixed(2) + "M",
        country2: ((c2.area || 0) / 1e6).toFixed(2) + "M",
        value1: c1.area,
        value2: c2.area,
      },
      {
        label: "Population Density",
        country1: c1.area ? (((c1.population || 0) / c1.area) * 1000).toFixed(0) + "/km²" : "N/A",
        country2: c2.area ? (((c2.population || 0) / c2.area) * 1000).toFixed(0) + "/km²" : "N/A",
        value1: c1.area ? ((c1.population || 0) / c1.area) * 1000 : 0,
        value2: c2.area ? ((c2.population || 0) / c2.area) * 1000 : 0,
      },
      {
        label: "Capital",
        country1: c1.capital?.[0] || "N/A",
        country2: c2.capital?.[0] || "N/A",
      },
      {
        label: "Region",
        country1: c1.region || "N/A",
        country2: c2.region || "N/A",
      },
      {
        label: "Subregion",
        country1: c1.subregion || "N/A",
        country2: c2.subregion || "N/A",
      },
      {
        label: "Languages",
        country1: c1.languages ? Object.values(c1.languages).join(", ") : "N/A",
        country2: c2.languages ? Object.values(c2.languages).join(", ") : "N/A",
      },
      {
        label: "Currencies",
        country1: c1.currencies
          ? Object.values(c1.currencies)
              .map((c) => c.name)
              .join(", ")
          : "N/A",
        country2: c2.currencies
          ? Object.values(c2.currencies)
              .map((c) => c.name)
              .join(", ")
          : "N/A",
      },
    ]
  }, [selectedCountries])

  return (
    <div className="space-y-6">
      {/* Country Selectors */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[0, 1].map((index) => (
          <div key={index} className="bg-slate-800 border border-slate-700 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-white mb-4">
              {selectedCountries[index]?.name.common || "Select Country"}
            </h3>

            {selectedCountries[index]?.flags?.svg && (
              <img
                src={selectedCountries[index]?.flags?.svg || "/placeholder.svg"}
                alt={selectedCountries[index]?.name.common || "Country"}
                className="w-full h-40 object-cover rounded-lg mb-4"
              />
            )}

            <select
              value={selectedCountries[index]?.name.common || ""}
              onChange={(e) => {
                const country = countriesList.find((c) => c.name.common === e.target.value)
                handleSelectCountry(index, country || null)
              }}
              className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 transition"
            >
              <option value="">Select a country...</option>
              {countriesList
                .sort((a, b) => a.name.common.localeCompare(b.name.common))
                .map((country) => (
                  <option key={country.name.common} value={country.name.common}>
                    {country.name.common}
                  </option>
                ))}
            </select>

            {selectedCountries[index] && (
              <button
                onClick={() => handleSelectCountry(index, null)}
                className="mt-4 w-full px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition"
              >
                Clear
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Comparison Table */}
      {comparisonData ? (
        <div className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-900 border-b border-slate-700">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-300">Metric</th>
                <th className="px-6 py-3 text-center text-sm font-semibold text-slate-300">
                  {selectedCountries[0]?.name.common}
                </th>
                <th className="px-6 py-3 text-center text-sm font-semibold text-slate-300">
                  {selectedCountries[1]?.name.common}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {comparisonData.map((row, index) => (
                <tr key={index} className="hover:bg-slate-700/50 transition">
                  <td className="px-6 py-4 text-slate-300 font-medium">{row.label}</td>
                  <td className="px-6 py-4 text-center text-white">
                    {row.country1}
                    {row.value1 !== undefined && row.value2 !== undefined && (
                      <div className="mt-1 h-1 bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className="bg-linear-to-r from-blue-500 to-cyan-500 h-full"
                          style={{
                            width: `${(row.value1 / Math.max(row.value1, row.value2)) * 100}%`,
                          }}
                        />
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 text-center text-white">
                    {row.country2}
                    {row.value1 !== undefined && row.value2 !== undefined && (
                      <div className="mt-1 h-1 bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className="bg-linear-to-r from-purple-500 to-pink-500 h-full"
                          style={{
                            width: `${(row.value2 / Math.max(row.value1, row.value2)) * 100}%`,
                          }}
                        />
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-12 text-center">
          <p className="text-slate-400">Select two countries to compare</p>
        </div>
      )}
    </div>
  )
}
