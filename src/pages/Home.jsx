import {
  ArrowRight,
  Sparkles,
  Building2,
  LayoutDashboard,
  BarChart3,
} from "lucide-react";
import { Link } from "react-router-dom";

const highlights = [
  {
    icon: Building2,
    label: "Smart Layouts",
  },
  {
    icon: LayoutDashboard,
    label: "Space Planning",
  },
  {
    icon: BarChart3,
    label: "Planning Analytics",
  },
];

function Home() {
  return (
    <main className="relative flex min-h-screen items-center overflow-hidden px-4 pb-12 pt-28 sm:px-6 md:px-10 md:pt-28">

      <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-sky-400/10 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-emerald-400/10 blur-[110px]" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-sky-300/10 blur-[100px]" />

      <div className="relative z-10 mx-auto w-full max-w-6xl">

        <section className="grid items-center gap-10 md:grid-cols-2 md:gap-12 lg:gap-16">

          <div className="flex justify-center">
            <div className="relative flex aspect-square w-full max-w-85 items-center justify-center">

              <div className="absolute inset-5 rounded-full border border-sky-300/20 bg-slate-900/20 backdrop-blur-sm" />

              <div className="absolute inset-12 rounded-full border border-emerald-300/20" />

              <div className="absolute inset-20 rounded-full bg-linear-to-br from-sky-400/20 to-emerald-400/20 blur-3xl" />

              <div className="absolute h-48 w-48 rounded-full border border-sky-300/10 shadow-[0_0_80px_rgba(56,189,248,0.12)] sm:h-60 sm:w-60" />

              <img
                src="/MediPlan.png"
                alt="MediPlan Logo"
                className="relative z-10 h-40 w-40 object-contain drop-shadow-[0_10px_35px_rgba(91,155,213,0.4)] transition-transform duration-500 hover:scale-105 sm:h-52 sm:w-52"
              />

            </div>
          </div>

          <div className="flex flex-col items-center text-center md:items-start md:text-left">

            <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3.5 py-2 text-xs font-semibold tracking-wide text-sky-300">
              <Sparkles size={14} />
              AI-POWERED HOSPITAL PLANNING
            </span>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              MediPlan
            </h1>

            <h2 className="mt-3 max-w-lg text-xl font-semibold leading-snug text-sky-300 sm:text-2xl">
              Intelligent Hospital Planning
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-7 text-slate-300 sm:text-base">
              Transform hospital infrastructure requirements into
              optimized floor layouts with AI-powered planning,
              visualization, and smart space management.
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-2.5 md:justify-start">

              {highlights.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-700/60 bg-slate-800/40 px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-sky-400/40 hover:text-sky-300"
                  >
                    <Icon size={15} className="text-sky-300" />
                    {item.label}
                  </div>
                );
              })}

            </div>

            <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row">

              <Link
                to="/dashboard"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-sky-500 to-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-950/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-sky-950/40"
              >
                Explore MediPlan

                <ArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/services"
                className="inline-flex items-center justify-center rounded-xl border border-slate-600/70 bg-slate-800/30 px-6 py-3 text-sm font-semibold text-slate-300 transition-all duration-300 hover:border-sky-400/40 hover:bg-slate-800/70 hover:text-white"
              >
                Explore Services
              </Link>

            </div>

          </div>

        </section>

      </div>
    </main>
  );
}

export default Home;