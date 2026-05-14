"use client";

import React, { type ChangeEvent, useState } from "react";
import Link from "next/link";

export default function Support() {
  const [activeTab, setActiveTab] = useState("faq");
  const [formData, setFormData] = useState({
    subject: "",
    description: "",
    priority: "medium",
  });

  const [faqs] = useState([
    {
      id: 1,
      question: "How do I book a transport?",
      answer:
        "Visit the Transport page, fill in your details, get an estimate, and confirm your booking. Payment will be processed securely.",
    },
    {
      id: 2,
      question: "What payment methods are accepted?",
      answer:
        "We accept Stripe, PayPal, and local CMI payments for Moroccan customers.",
    },
    {
      id: 3,
      question: "Can I cancel my booking?",
      answer:
        "Yes! You can cancel with a full refund if done 24 hours before the scheduled pickup time.",
    },
    {
      id: 4,
      question: "Is there customer support available?",
      answer:
        "Yes, our support team is available 24/7 through the support ticket system.",
    },
  ]);

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmitTicket = async () => {
    try {
      const token = localStorage.getItem("authToken");
      const response = await fetch("/api/support/ticket", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      alert("Support ticket created! ID: " + data.id);
      setFormData({ subject: "", description: "", priority: "medium" });
    } catch (error) {
      console.error("Error creating ticket:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <main className="max-w-5xl mx-auto px-4 py-12">
        <div className="rounded-[2rem] bg-white/90 ring-1 ring-slate-200 shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-blue-700 to-cyan-600 px-8 py-12 text-white sm:px-12">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-100">
                  Support & assistance
                </p>
                <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
                  Nous sommes là pour vous aider
                </h1>
                <p className="mt-4 max-w-2xl text-slate-100 sm:text-lg">
                  Consultez les réponses rapides ou créez un ticket pour une
                  aide personnalisée.
                </p>
              </div>
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                Retour à l'accueil
              </Link>
            </div>
          </div>

          <div className="space-y-8 px-6 py-10 sm:px-10 sm:py-12">
            <div className="rounded-3xl bg-white p-6 shadow-xl ring-1 ring-slate-200">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-2xl font-semibold text-slate-900">
                    Support & Help
                  </h2>
                  <p className="mt-2 text-slate-600">
                    Choisissez entre FAQ et ticket de support.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => setActiveTab("faq")}
                    className={`rounded-2xl px-6 py-3 text-sm font-semibold transition ${
                      activeTab === "faq"
                        ? "bg-blue-600 text-white"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    FAQ
                  </button>
                  <button
                    onClick={() => setActiveTab("ticket")}
                    className={`rounded-2xl px-6 py-3 text-sm font-semibold transition ${
                      activeTab === "ticket"
                        ? "bg-blue-600 text-white"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    Créer un ticket
                  </button>
                </div>
              </div>
            </div>

            {activeTab === "faq" && (
              <div className="space-y-4">
                {faqs.map((faq) => (
                  <details
                    key={faq.id}
                    className="rounded-3xl bg-slate-50 p-6 shadow-sm ring-1 ring-slate-200"
                  >
                    <summary className="font-semibold text-lg text-slate-900 cursor-pointer hover:text-blue-600">
                      {faq.question}
                    </summary>
                    <p className="mt-4 text-slate-600">{faq.answer}</p>
                  </details>
                ))}
              </div>
            )}

            {activeTab === "ticket" && (
              <div className="rounded-3xl bg-white p-8 shadow-xl ring-1 ring-slate-200">
                <h2 className="text-2xl font-semibold text-slate-900 mb-6">
                  Créer un ticket de support
                </h2>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Sujet
                    </label>
                    <input
                      type="text"
                      name="subject"
                      placeholder="Décrivez brièvement votre problème"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm transition focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Description
                    </label>
                    <textarea
                      name="description"
                      placeholder="Fournissez des détails sur votre problème"
                      rows={5}
                      value={formData.description}
                      onChange={handleInputChange}
                      className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm transition focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Priorité
                    </label>
                    <select
                      name="priority"
                      value={formData.priority}
                      onChange={handleInputChange}
                      className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm transition focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200"
                    >
                      <option value="low">Faible</option>
                      <option value="medium">Moyenne</option>
                      <option value="high">Élevée</option>
                    </select>
                  </div>

                  <button
                    onClick={handleSubmitTicket}
                    className="w-full rounded-2xl bg-blue-600 px-6 py-3 text-lg font-semibold text-white shadow-lg transition hover:bg-blue-700"
                  >
                    Envoyer le ticket
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
