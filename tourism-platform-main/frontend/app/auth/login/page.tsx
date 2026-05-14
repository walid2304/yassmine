"use client";

import { type ChangeEvent, type FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { authApi } from "@/lib/api";
import { setAuthToken, setUserData } from "@/lib/auth";

export default function LoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setStatus("Connexion en cours...");
    setLoading(true);

    try {
      const response = await authApi.login(formData.email, formData.password);
      setAuthToken(response.token);
      setUserData(response.user);
      setStatus("Connexion réussie, redirection...");
      router.push("/account");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Échec de la connexion. Veuillez réessayer.",
      );
      setStatus("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center px-4">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-slate-900 text-center mb-2">
          Connexion
        </h1>
        <p className="text-center text-sm text-slate-600 mb-6">
          Entrez votre email et mot de passe pour accéder à votre espace.
        </p>

        <div className="mb-6 rounded-2xl border border-blue-200 bg-blue-50/80 p-4 text-sm text-slate-700">
          <p className="font-semibold text-slate-900 mb-2">Besoin d’aide ?</p>
          <ul className="list-disc list-inside space-y-1">
            <li>
              Utilisez l’adresse email avec laquelle vous vous êtes inscrit.
            </li>
            <li>Vérifiez que votre mot de passe est correct.</li>
            <li>
              Si vous avez oublié votre mot de passe, utilisez la page{" "}
              <a
                href="/auth/forgot-password"
                className="text-blue-600 hover:underline"
              >
                Mot de passe oublié
              </a>
              .
            </li>
          </ul>
        </div>

        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-sm">
            {error}
          </div>
        )}

        {status && !error && (
          <div
            className="bg-blue-50 text-blue-700 p-3 rounded mb-4 text-sm"
            aria-live="polite"
          >
            {status}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Adresse email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="exemple@domaine.com"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg bg-slate-50 placeholder-slate-500 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Mot de passe
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Votre mot de passe"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg bg-slate-50 placeholder-slate-500 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400 transition"
          >
            {loading ? "Connexion..." : "Se connecter"}
          </button>
        </form>

        <p className="text-center mt-4 text-gray-600">
          Pas encore de compte ?{" "}
          <a
            href="/auth/register"
            className="text-blue-600 hover:underline font-semibold"
          >
            S&apos;inscrire
          </a>
        </p>
      </div>
    </div>
  );
}
