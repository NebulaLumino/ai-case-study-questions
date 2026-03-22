"use client";

import { useState } from "react";

export default function CaseStudyQuestionsPage() {
  const [form, setForm] = useState({
    customerCompany: "",
    industry: "",
    customerRole: "",
    outcomeAchieved: "",
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const generate = async () => {
    if (!form.customerCompany || !form.outcomeAchieved) {
      setError("Please fill in customer company and outcome achieved.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-2">
            Case Study Interview Questions Generator
          </h1>
          <p className="text-gray-400">Generate 15-question interview guides for case study research</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6 space-y-5">
            <h2 className="text-xl font-semibold text-gray-200">Customer Details</h2>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Customer Company *</label>
              <input
                type="text"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500"
                placeholder="e.g., TechCorp Inc."
                value={form.customerCompany}
                onChange={(e) => setForm({ ...form, customerCompany: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Industry</label>
              <input
                type="text"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500"
                placeholder="e.g., Healthcare SaaS"
                value={form.industry}
                onChange={(e) => setForm({ ...form, industry: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Customer Role</label>
              <input
                type="text"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500"
                placeholder="e.g., VP of Operations"
                value={form.customerRole}
                onChange={(e) => setForm({ ...form, customerRole: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Outcome Achieved *</label>
              <textarea
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 resize-none"
                rows={3}
                placeholder="e.g., Reduced customer onboarding time from 14 days to 3 days; decreased churn by 45%..."
                value={form.outcomeAchieved}
                onChange={(e) => setForm({ ...form, outcomeAchieved: e.target.value })}
              />
            </div>

            {error && <p className="text-red-400 text-sm">{error}</p>}

            <button
              onClick={generate}
              disabled={loading}
              className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-all"
            >
              {loading ? "Generating..." : "Generate Questions"}
            </button>
          </div>

          <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-gray-200 mb-4">Generated Interview Guide</h2>
            {result ? (
              <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap overflow-auto max-h-[600px]">
                {result}
              </div>
            ) : (
              <div className="flex items-center justify-center h-64 text-gray-600">
                <p>Your generated interview guide will appear here</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
