"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

type HealthState = "checking" | "online" | "offline";

export default function Home() {
  const [apiStatus, setApiStatus] = useState<HealthState>("checking");

  useEffect(() => {
    fetch(
      `${process.env.NEXT_PUBLIC_API_ORIGIN || "http://localhost:4000"}/health`,
    )
      .then((res) => {
        setApiStatus(res.ok ? "online" : "offline");
      })
      .catch(() => setApiStatus("offline"));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <section className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-purple-700 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-8 flex justify-center">
              <div className="rounded-full bg-white/10 p-4 backdrop-blur-sm">
                <svg
                  className="h-12 w-12"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                </svg>
              </div>
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              Découvrez le Maroc
            </h1>
            <p className="mt-6 text-lg leading-8 text-blue-100">
              Explorez des destinations uniques, réservez vos transports, gérez
              vos locations et soutenez les voyageurs depuis une seule
              plateforme.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link
                href="/catalog"
                className="rounded-lg bg-white px-8 py-4 text-lg font-semibold text-blue-600 shadow-lg transition hover:bg-gray-50 hover:shadow-xl"
              >
                Explorer le Catalogue
              </Link>
              <Link
                href="/transport"
                className="rounded-lg border-2 border-white px-8 py-4 text-lg font-semibold text-white transition hover:bg-white hover:text-blue-600"
              >
                Réserver un Transport
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" className="fill-white">
            <path d="M0,32L48,37.3C96,43,192,53,288,58.7C384,64,480,64,576,58.7C672,53,768,43,864,48C960,53,1056,75,1152,80C1248,85,1344,75,1392,69.3L1440,64L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"></path>
          </svg>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-8">
        <div className="rounded-3xl bg-gradient-to-r from-blue-600 to-sky-500 p-8 text-white shadow-2xl sm:p-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-blue-200">
                Besoin d’aide ?
              </p>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                Connectez-vous ou créez un compte pour réserver facilement.
              </h2>
              <p className="mt-4 max-w-2xl text-blue-100">
                En vous connectant, vous pourrez suivre vos réservations, gérer
                vos transports et retrouver vos destinations favorites.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/auth/login"
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-blue-700 shadow-lg hover:bg-slate-100 transition"
              >
                Se connecter
              </Link>
              <Link
                href="/auth/register"
                className="inline-flex items-center justify-center rounded-full border border-white/70 bg-white/10 px-6 py-3 text-sm font-semibold text-white shadow-lg hover:bg-white/20 transition"
              >
                S’inscrire
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              Fonctionnalités Principales
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Tout ce dont vous avez besoin pour voyager au Maroc
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: "🏛️",
                title: "Catalogue Complet",
                description:
                  "Découvrez des lieux uniques avec photos, avis et filtres avancés.",
              },
              {
                icon: "🚗",
                title: "Transport & Location",
                description:
                  "Réservez vos transports et locations de voiture en quelques clics.",
              },
              {
                icon: "👥",
                title: "Support Voyageurs",
                description: "Assistance 24/7 et gestion des réservations.",
              },
              {
                icon: "⭐",
                title: "Avis & Notes",
                description: "Lisez les expériences des autres voyageurs.",
              },
              {
                icon: "💳",
                title: "Paiements Sécurisés",
                description:
                  "Transactions sécurisées avec multiples méthodes de paiement.",
              },
              {
                icon: "📱",
                title: "Interface Mobile",
                description: "Expérience optimale sur tous vos appareils.",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="rounded-xl bg-gradient-to-br from-white to-gray-50 p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-100"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-700 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 md:grid-cols-4 text-center">
            {[
              { number: "1000+", label: "Destinations" },
              { number: "50000+", label: "Voyageurs" },
              { number: "4.8/5", label: "Note Moyenne" },
              { number: "24/7", label: "Support" },
            ].map((stat, index) => (
              <div key={index}>
                <div className="text-3xl font-bold mb-2">{stat.number}</div>
                <div className="text-blue-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl mb-6">
            Prêt à Explorer le Maroc ?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Rejoignez des milliers de voyageurs qui découvrent les merveilles du
            Maroc avec notre plateforme.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/auth/register"
              className="rounded-lg bg-blue-600 px-8 py-4 text-lg font-semibold text-white shadow-lg transition hover:bg-blue-700 hover:shadow-xl"
            >
              Créer un Compte
            </Link>
            <Link
              href="/auth/login"
              className="rounded-lg border-2 border-blue-600 px-8 py-4 text-lg font-semibold text-blue-600 transition hover:bg-blue-50"
            >
              Se Connecter
            </Link>
          </div>
        </div>
      </section>

      <div className="fixed bottom-4 right-4 bg-white rounded-lg shadow-lg p-4 border">
        <p className="text-sm text-gray-600">
          Statut API:{" "}
          <span
            className={
              apiStatus === "online"
                ? "font-semibold text-green-600"
                : apiStatus === "offline"
                  ? "font-semibold text-red-600"
                  : "font-semibold text-gray-600"
            }
          >
            {apiStatus === "checking"
              ? "vérification..."
              : apiStatus === "online"
                ? "en ligne"
                : "hors ligne"}
          </span>
        </p>
      </div>
    </div>
  );
}
