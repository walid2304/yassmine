"use client";

import { type ChangeEvent, type FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { authApi } from "@/lib/api";
import { setAuthToken, setUserData } from "@/lib/auth";

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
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
    setStatus("Création du compte en cours...");

    if (formData.password !== formData.confirmPassword) {
      setError("Les mots de passe ne correspondent pas");
      setStatus("");
      return;
    }

    setLoading(true);

    try {
      const response = await authApi.register({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        password: formData.password,
      });
      setAuthToken(response.token);
      setUserData(response.user);
      setStatus("Inscription réussie, redirection...");
      router.push("/account");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Échec de l’inscription. Veuillez réessayer.",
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
          Créer un compte
        </h1>
        <p className="text-center text-sm text-slate-600 mb-6">
          Remplissez ce formulaire pour accéder à votre espace et réserver
          rapidement.
        </p>

        {error && (
          <div
            className="bg-red-100 text-red-700 p-3 rounded mb-4 text-sm"
            role="alert"
          >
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

        <div className="mb-6 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
          <p className="font-semibold text-slate-900 mb-2">
            Aide à l’inscription
          </p>
          <ul className="list-disc list-inside space-y-1">
            <li>Choisissez un mot de passe d’au moins 8 caractères.</li>
            <li>
              Assurez-vous que le mot de passe et sa confirmation correspondent.
            </li>
            <li>
              Vous pouvez vous connecter ensuite avec votre adresse email et
              votre mot de passe.
            </li>
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Prénom
              </label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="Votre prénom"
                className="w-full px-4 py-3 border border-slate-300 rounded-lg bg-slate-50 placeholder-slate-500 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Nom
              </label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Votre nom"
                className="w-full px-4 py-3 border border-slate-300 rounded-lg bg-slate-50 placeholder-slate-500 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
          </div>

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
              className="w-full px-4 py-3 border border-slate-300 rounded-lg bg-slate-50 placeholder-slate-500 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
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
              placeholder="8 caractères minimum"
              className="w-full px-4 py-3 border border-slate-300 rounded-lg bg-slate-50 placeholder-slate-500 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Confirmer le mot de passe
            </label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Répétez votre mot de passe"
              className="w-full px-4 py-3 border border-slate-300 rounded-lg bg-slate-50 placeholder-slate-500 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400 transition"
          >
            {loading ? "Création du compte..." : "S’inscrire"}
          </button>
        </form>

        <p className="text-center mt-4 text-gray-600">
          Vous avez déjà un compte ?{" "}
          <a
            href="/auth/login"
            className="text-blue-600 hover:underline font-semibold"
          >
            Se connecter
          </a>
        </p>
      </div>
    </div>
  );
}
