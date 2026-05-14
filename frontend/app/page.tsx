"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type HealthState = "checking" | "online" | "offline";

export default function Home() {
  const [apiStatus, setApiStatus] = useState<HealthState>("checking");

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_ORIGIN || "http://localhost:4000"}/health`)
      .then((res) => {
        setApiStatus(res.ok ? "online" : "offline");
      })
      .catch(() => setApiStatus("offline"));
  }, []);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-950">
      <section className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-16">
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-blue-700">
            Morocco travel operations
          </p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            Tourism Platform
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-700">
            Discover destinations, book transport, manage rentals, and support
            travelers from one dashboard.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/catalog"
            className="rounded-md bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
          >
            Explore catalog
          </Link>
          <Link
            href="/transport"
            className="rounded-md border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-white"
          >
            Book transport
          </Link>
          <Link
            href="/auth/login"
            className="rounded-md border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-white"
          >
            Login
          </Link>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {[
            ["Catalog", "Curated locations, prices, ratings, and filters."],
            ["Transport", "Ride estimates and booking flow for travelers."],
            ["Admin", "Operational dashboard for bookings and users."],
          ].map(([title, description]) => (
            <div key={title} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="font-semibold">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
            </div>
          ))}
        </div>

        <p className="mt-8 text-sm text-slate-600">
          API status:{" "}
          <span
            className={
              apiStatus === "online"
                ? "font-semibold text-emerald-700"
                : apiStatus === "offline"
                  ? "font-semibold text-red-700"
                  : "font-semibold text-slate-700"
            }
          >
            {apiStatus === "checking"
              ? "checking..."
              : apiStatus === "online"
                ? "online"
                : "offline"}
          </span>
        </p>
      </section>
    </main>
  );
}




