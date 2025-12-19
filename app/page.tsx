"use client"

import Link from "next/link"
import { Globe, MapPin, Users, TrendingUp } from "lucide-react"

export default function Page() {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Ambient background effect */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />

      {/* Top-right auth buttons */}
      <div className="fixed right-6 top-6 flex gap-3 z-50">
        <Link
          href="/Form/login"
          className="px-6 py-2.5 rounded-full bg-secondary/50 backdrop-blur-sm text-foreground text-sm font-medium hover:bg-secondary transition-all duration-200 border border-border/50"
        >
          Login
        </Link>
        <Link
          href="/Form/register"
          className="px-6 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-all duration-200 shadow-lg shadow-primary/20"
        >
          Register
        </Link>
      </div>

      {/* Main content */}
      <div className="relative min-h-screen flex flex-col items-center justify-center px-4">
        <header className="text-center max-w-5xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 backdrop-blur-sm">
            <Globe className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Discover the World</span>
          </div>

          {/* Main heading */}
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.1] tracking-tight mb-6 text-balance">
            Explore the <span className="text-primary">world's</span>
            <br />
            countries
          </h1>

          {/* Description */}
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed text-balance">
            Your comprehensive platform to discover, explore, and manage country information with powerful admin tools
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
            <Link
              href="/Form/register"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-primary text-primary-foreground text-base font-semibold hover:bg-primary/90 transition-all duration-200 shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-primary/30 hover:scale-105"
            >
              Get Started
            </Link>
            <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-secondary text-secondary-foreground text-base font-semibold hover:bg-secondary/80 transition-all duration-200 border border-border/50">
              Learn More
            </button>
          </div>

          {/* Feature cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="group p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-card-foreground">200+ Countries</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Access detailed information about every country in the world
              </p>
            </div>

            <div className="group p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-card-foreground">Admin Tools</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Powerful content management system for administrators
              </p>
            </div>

            <div className="group p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-card-foreground">Live Updates</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Real-time data updates and comprehensive statistics
              </p>
            </div>
          </div>
        </header>
      </div>
    </div>
  )
}
