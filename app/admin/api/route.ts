import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const fieldsParam = "fields=name,region,population,area,flags,capital,languages,currencies"
    const response = await fetch(`https://restcountries.com/v3.1/all?${fieldsParam}`, {
      headers: {
        Accept: "application/json",
      },
    })

    if (!response.ok) {
      throw new Error(`REST Countries API returned ${response.status}`)
    }

    const data = await response.json()

    return NextResponse.json(data) // ✅ use NextResponse.json
  } catch (error) {
    console.error("Countries API error:", error)
    return NextResponse.json({ error: "Failed to fetch countries" }, { status: 500 })
  }
}
