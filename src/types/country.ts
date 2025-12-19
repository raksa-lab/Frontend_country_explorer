export interface Country {
  name: {
    common: string
    official?: string
  }

  population?: number
  area?: number
  capital?: string[]
  region?: string
  subregion?: string

  languages?: Record<string, string>
  currencies?: Record<string, { name: string }>

  flags?: {
    svg?: string
    png?: string
  }

  [key: string]: any
}
