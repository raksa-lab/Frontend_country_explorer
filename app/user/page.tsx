"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

export default function UserPage() {
  const router = useRouter()

  useEffect(() => {
    // Redirect users to the landing page
    router.replace("/")
  }, [router])

  return null
}
