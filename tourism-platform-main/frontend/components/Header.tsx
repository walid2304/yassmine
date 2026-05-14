"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  clearAuthToken,
  clearUserData,
  getUserData,
  isAuthenticated,
  type UserData,
} from "../lib/auth";

export default function Header() {
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [user, setUser] = useState<UserData | null>(null);

  useEffect(() => {
    const syncAuthState = () => {
      setAuthenticated(isAuthenticated());
      setUser(getUserData());
    };

    syncAuthState();

    window.addEventListener("auth-change", syncAuthState);
    window.addEventListener("storage", syncAuthState);

    return () => {
      window.removeEventListener("auth-change", syncAuthState);
      window.removeEventListener("storage", syncAuthState);
    };
  }, []);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  const handleLogout = () => {
    clearAuthToken();
    clearUserData();
    closeMobileMenu();
    router.push("/");
    router.refresh();
  };

  const userLabel =
    [user?.firstName, user?.lastName].filter(Boolean).join(" ").trim() ||
    user?.email ||
    "Mon compte";

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 shadow-lg backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <Link href="/" className="flex items-center space-x-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 via-blue-600 to-indigo-700 shadow-md">
            <span className="text-sm font-bold tracking-[0.18em] text-white">MV</span>
          </div>
          <div>
            <span className="block bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-2xl font-bold text-transparent">
              MarocVoyage
            </span>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">
              Travel Platform
            </span>
          </div>
        </Link>

        <nav className="hidden items-center space-x-8 md:flex">
          <Link
            href="/"
            className="font-medium text-gray-700 transition-colors hover:text-blue-600"
          >
            Accueil
          </Link>
          <Link
            href="/catalog"
            className="font-medium text-gray-700 transition-colors hover:text-blue-600"
          >
            Catalogue
          </Link>
          <Link
            href="/transport"
            className="font-medium text-gray-700 transition-colors hover:text-blue-600"
          >
            Transport
          </Link>
          <Link
            href="/rentals"
            className="font-medium text-gray-700 transition-colors hover:text-blue-600"
          >
            Locations
          </Link>
          <Link
            href="/support"
            className="font-medium text-gray-700 transition-colors hover:text-blue-600"
          >
            Support
          </Link>
        </nav>

        <div className="hidden items-center space-x-4 md:flex">
          {authenticated ? (
            <>
              <Link
                href="/account"
                className="rounded-lg border border-slate-200 px-4 py-2 font-medium text-slate-700 transition-colors hover:bg-slate-50"
              >
                {userLabel}
              </Link>
              {user?.role === "admin" && (
                <Link
                  href="/admin/dashboard"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 transition-all hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  Admin Panel
                </Link>
              )}
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-lg bg-slate-900 px-5 py-2 font-semibold text-white transition-colors hover:bg-slate-800"
              >
                Deconnexion
              </button>
            </>
          ) : (
            <>
              <Link
                href="/auth/login"
                className="rounded-lg border border-blue-600 px-6 py-2 font-medium text-blue-600 transition-colors hover:bg-blue-50"
              >
                Connexion
              </Link>
              <Link
                href="/auth/register"
                className="rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-2 font-semibold text-white shadow-md transition-all hover:from-blue-700 hover:to-purple-700 hover:shadow-lg"
              >
                S&apos;inscrire
              </Link>
            </>
          )}
        </div>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="rounded-lg p-2 transition-colors hover:bg-gray-100 md:hidden"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="space-y-4 border-t border-gray-200 bg-white px-4 py-6 shadow-lg md:hidden">
          <Link
            href="/"
            className="block py-2 font-medium text-gray-700 hover:text-blue-600"
            onClick={closeMobileMenu}
          >
            Accueil
          </Link>
          <Link
            href="/catalog"
            className="block py-2 font-medium text-gray-700 hover:text-blue-600"
            onClick={closeMobileMenu}
          >
            Catalogue
          </Link>
          <Link
            href="/transport"
            className="block py-2 font-medium text-gray-700 hover:text-blue-600"
            onClick={closeMobileMenu}
          >
            Transport
          </Link>
          <Link
            href="/rentals"
            className="block py-2 font-medium text-gray-700 hover:text-blue-600"
            onClick={closeMobileMenu}
          >
            Locations
          </Link>
          <Link
            href="/support"
            className="block py-2 font-medium text-gray-700 hover:text-blue-600"
            onClick={closeMobileMenu}
          >
            Support
          </Link>
          <div className="space-y-3 border-t border-gray-200 pt-4">
            {authenticated ? (
              <>
                <Link
                  href="/account"
                  className="block w-full rounded-lg bg-slate-100 px-4 py-2 text-center font-semibold text-slate-700"
                  onClick={closeMobileMenu}
                >
                  {userLabel}
                </Link>
                {user?.role === "admin" && (
                  <Link
                    href="/admin/dashboard"
                    className="block w-full rounded-lg bg-slate-100 px-4 py-2 text-center font-semibold text-slate-700"
                    onClick={closeMobileMenu}
                  >
                    Admin Panel
                  </Link>
                )}
                <button
                  type="button"
                  onClick={handleLogout}
                  className="block w-full rounded-lg bg-slate-900 px-4 py-2 text-center font-semibold text-white"
                >
                  Deconnexion
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/auth/login"
                  className="block w-full rounded-lg border border-blue-600 px-4 py-2 text-center font-medium text-blue-600"
                  onClick={closeMobileMenu}
                >
                  Connexion
                </Link>
                <Link
                  href="/auth/register"
                  className="block w-full rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-center font-semibold text-white"
                  onClick={closeMobileMenu}
                >
                  S&apos;inscrire
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
