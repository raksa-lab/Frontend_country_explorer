"use client";

import { useEffect, useState } from "react";
import { AdminLayout } from "@/components/admin-layout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { OverviewStats } from "@/components/overview-stats";

export default function AdminDashboard() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [featuredCount, setFeaturedCount] = useState(0);

  useEffect(() => {
    // Ensure this effect body only runs on the client to avoid server-side localStorage access
    if (typeof window === "undefined") return;

    const adminUser = localStorage.getItem("adminUser");
    if (!adminUser) {
      // Not logged in, redirect to login
      window.location.href = "/Form/login";
      return;
    }

    const fetchCountries = async () => {
      try {
        const response = await fetch("https://restcountries.com/v3.1/all");
        const data = await response.json();
        setCountries(data);
      } catch (error) {
        console.error("Error fetching countries:", error);
      } finally {
        setLoading(false);
      }
    };

    // Read featured count from localStorage (safe now that we're on client)
    const featured = JSON.parse(
      localStorage.getItem("featuredCountries") || "[]"
    );
    setFeaturedCount(Array.isArray(featured) ? featured.length : 0);

    fetchCountries();
  }, []);

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Dashboard Overview</h1>
          <p className="text-muted-foreground">
            View system summary and key metrics
          </p>
        </div>

        {!loading && <OverviewStats countries={countries} />}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Total Countries</CardTitle>
              <CardDescription>Countries in database</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{countries.length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Featured Countries</CardTitle>
              <CardDescription>Marked as featured</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{featuredCount}</div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}
