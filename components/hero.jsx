"use client";
import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  TrendingUp,
  BarChart2,
  Brain,
  ShieldCheck,
  Zap,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

const data = [
  { month: "Jan", income: 4000, expense: 2400 },
  { month: "Feb", income: 4200, expense: 2600 },
  { month: "Mar", income: 4800, expense: 2700 },
  { month: "Apr", income: 5100, expense: 2900 },
  { month: "May", income: 5300, expense: 3100 },
];

const LandingPage = () => {
  return (
    <div className="relative bg-gradient-to-b from-[#f8faff] via-white to-[#f1f5ff] text-gray-800 overflow-hidden">
      {/* ====== Animated Gradient Background ====== */}
      {/* <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute w-[900px] h-[900px] bg-gradient-to-r from-indigo-400/40 to-purple-500/30 rounded-full blur-3xl top-[-400px] left-[-200px] animate-pulse-slow" />
        <div className="absolute w-[800px] h-[800px] bg-gradient-to-r from-blue-400/40 to-teal-400/30 rounded-full blur-3xl bottom-[-300px] right-[-150px] animate-float-slow" />
      </div> */}

      {/* ====== HERO ====== */}
       {/* ================= HERO SECTION ================= */}
      <section className="relative flex flex-col items-center justify-center py-32 px-6 md:px-16 lg:px-24 text-center bg-gradient-to-b from-indigo-50 via-white to-transparent">
        {/* Glowing Orbs Background */}
        <div className="absolute inset-0 -z-10 overflow-hidden opacity-70 blur-3xl">
          <div className="absolute w-[600px] h-[600px] bg-indigo-300/40 rounded-full -top-40 left-1/4 animate-pulse-slow" />
          <div className="absolute w-[700px] h-[700px] bg-purple-400/30 rounded-full bottom-0 right-1/4 animate-float-slow" />
        </div>

        <p className="text-primary font-semibold tracking-wide uppercase mb-4 animate-fade-in-down">
          FinSight AI
        </p>

        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-4 animate-pop-in">
          Take Control of Your{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">
            Finances
          </span>{" "}
          with AI
        </h1>

        <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-in-up">
          Intelligent insights, expense prediction, and financial clarity — all
          powered by next-gen AI analytics.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-5 justify-center animate-fade-in-up delay-150">
          <Link
            href="/dashboard"
            className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-10 py-4 rounded-xl font-semibold shadow-lg hover:shadow-indigo-300/50 hover:scale-105 transition-all"
          >
            Get Started Free
          </Link>

        </div>
      </section>

      {/* ====== FEATURE CARDS ====== */}
      <section className="py-28 px-6 md:px-16 lg:px-24 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-20">
          Smarter, Simpler, More Predictive
        </h2>

        <div className="grid md:grid-cols-3 gap-12 max-w-7xl mx-auto">
          {[
            {
              icon: <Brain className="w-10 h-10 text-indigo-500" />,
              title: "AI Predictions",
              desc: "Know your next month’s balance and spending habits before they happen.",
            },
            {
              icon: <BarChart2 className="w-10 h-10 text-indigo-500" />,
              title: "Visual Insights",
              desc: "Get actionable visualizations that help you make smarter financial choices.",
            },
            {
              icon: <ShieldCheck className="w-10 h-10 text-indigo-500" />,
              title: "End-to-End Security",
              desc: "Your data stays encrypted, private, and fully under your control.",
            },
          ].map((f, i) => (
            <div
              key={i}
              className="relative p-10 rounded-3xl bg-white/60 backdrop-blur-xl border border-gray-200 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-200/30 via-white/10 to-transparent opacity-50 rounded-3xl pointer-events-none" />
              <div className="flex justify-center mb-6">{f.icon}</div>
              <h3 className="text-2xl font-semibold mb-3">{f.title}</h3>
              <p className="text-gray-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ====== CHART PREVIEW ====== */}
      <section className="py-28 px-6 md:px-16 lg:px-24 bg-gradient-to-tr from-indigo-50 to-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            Visualize Every Step Toward Growth
          </h2>
          <p className="text-gray-600 mb-12 max-w-2xl mx-auto text-lg">
            Beautiful, interactive insights that show exactly where your money
            goes — and how it grows.
          </p>

          <div className="w-full h-80 bg-white/70 backdrop-blur-xl border border-gray-200 rounded-3xl shadow-2xl p-6 hover:shadow-indigo-200 transition-shadow">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <XAxis dataKey="month" stroke="#aaa" />
                <YAxis stroke="#aaa" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(255,255,255,0.95)",
                    borderRadius: "12px",
                    border: "1px solid #eee",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="income"
                  stroke="#6366f1"
                  strokeWidth={3}
                />
                <Line
                  type="monotone"
                  dataKey="expense"
                  stroke="#a855f7"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* ====== CTA ====== */}
      <section className="relative py-32 px-6 md:px-16 lg:px-24 text-center bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 text-white">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
        <h2 className="text-5xl md:text-6xl font-extrabold mb-6">
          Take the Guesswork Out of Finance
        </h2>
        <p className="text-indigo-100 mb-10 text-lg max-w-2xl mx-auto">
          Get clarity, control, and confidence in every financial decision —
          powered by AI.
        </p>
        <Link
          href="/dashboard"
          className=" cursor-pointer inline-flex items-center gap-3 bg-white text-indigo-700 px-10 py-4 rounded-xl font-semibold shadow-xl hover:scale-110 transition-transform"
        >
          <Zap className="w-5 h-5" /> Start Your Free Trial
        </Link>
      </section>
    </div>
  );
};

export default LandingPage;
