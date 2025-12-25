"use client"

import { Search, Globe } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"

export default function Navbar() {
  const [searchFocused, setSearchFocused] = useState(false)
  const pathname = usePathname()
  console.log("Current Pathname:", pathname)


  const navItems = [
    { name: "Home", path: "/user" },
    { name: "Explore", path: "/user/explore" },
    { name: "Favorites", path: "/user/favorite" },
    { name: "Profile", path: "/user/profile" },
  ]

  // Logic: "Home" requires an exact match, others check if path starts with current route
  const checkActive = (path: string) => {
    if (path === "/user") return pathname === "/user"
    return pathname.startsWith(path)
  }

  return (
    <header className="bg-white p-2 shadow sticky top-0 z-50">
      <div className="flex items-center justify-between max-w-7xl mx-auto px-4">

        {/* LOGO */}
        <Link href="/user" className="flex items-center space-x-2">
          <Globe className="w-8 h-8 text-sky-600" />
          <span className="font-semibold text-lg bg-linear-to-r from-[#155DFC] to-[#009689] bg-clip-text text-transparent">
            CountryExplorer
          </span>
        </Link>

        {/* NAVIGATION */}
        <nav className="flex space-x-8">
          {navItems.map((item) => {
            const isActive = checkActive(item.path)

            return (
              <Link
                key={item.name}
                href={item.path}
                className={`relative group text-sm font-medium transition-colors py-2 ${
                  isActive ? "text-blue-600!" : "!text-gray-600 hover:text-blue-600"
                }`}
              >
                {item.name}
                <span
                  className={`absolute left-0 bottom-0 h-0.5 bg-blue-600! transition-all duration-300 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            )
          })}
        </nav>

        {/* SEARCH BAR */}
        <div className="flex justify-end w-1/4">
          <div
            className={`flex items-center bg-gray-100 rounded-md px-3 py-1.5 transition-all ${
              searchFocused ? "ring-2 ring-sky-500 bg-white shadow-sm" : "hover:bg-gray-200"
            }`}
          >
            <Search className="w-4 h-4 !text-gray-600 mr-2" />
            <input
              placeholder="Search countries..."
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              className="bg-transparent outline-none text-sm w-full placeholder:text-gray-400"
            />
          </div>
        </div>

      </div>
    </header>
  )
}
