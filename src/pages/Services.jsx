import {
  Building2,
  Sparkles,
  BarChart3,
  ClipboardList,
  WandSparkles,
  ChartNoAxesCombined,
  Eye,
  Download,
} from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Hospital Layout Generation",
    description:
      "Generate optimized hospital floor plans based on infrastructure and space requirements.",
    color: "text-sky-300",
    bg: "bg-sky-400/10",
  },
  {
    icon: Sparkles,
    title: "AI Floor Plan Visualization",
    description:
      "Visualize generated layouts and explore department arrangements through an intuitive interface.",
    color: "text-purple-300",
    bg: "bg-purple-400/10",
  },
  {
    icon: BarChart3,
    title: "Smart Space Planning",
    description:
      "Analyze department allocation, monitor space utilization, and receive intelligent planning suggestions.",
    color: "text-emerald-300",
    bg: "bg-emerald-400/10",
  },
];

const workflow = [
  {
    icon: ClipboardList,
    title: "Enter Requirements",
    description: "Provide hospital infrastructure and space requirements.",
  },
  {
    icon: WandSparkles,
    title: "Generate Layout",
    description: "Create an optimized hospital floor plan.",
  },
  {
    icon: Eye,
    title: "Visualize the Plan",
    description: "Explore the generated layout and department arrangement.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Analyze Space",
    description: "Review space utilization and department allocation.",
  },
  {
    icon: Download,
    title: "Export & Save",
    description: "Apply recommendations and save or export your floor plan.",
  },
];

function Services() {
  return (
    <main className="relative min-h-screen overflow-hidden px-4 pb-12 pt-28 sm:px-6 md:px-10 md:pt-32">

      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-sky-400/10 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-20 h-96 w-96 rounded-full bg-emerald-400/10 blur-[110px]" />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col gap-10">

        <section className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[2px] text-sky-300">
            What We Offer
          </span>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Our Services
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-400">
            Simplifying hospital infrastructure planning with intelligent
            layouts, visualization, and space analytics.
          </p>
        </section>

        <section>
          <div className="grid gap-4 md:grid-cols-3">

            {services.map((service) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.title}
                  className="group rounded-2xl border border-slate-700/60 bg-soft/75 p-5 shadow-lg transition-all duration-300 hover:-translate-y-1.5 hover:border-sky-400/40 hover:bg-[#1b3448]"
                >
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${service.bg} ${service.color} transition-transform duration-300 group-hover:scale-110`}>
                    <Icon size={25} />
                  </div>

                  <h3 className="mt-5 text-base font-semibold text-white">
                    {service.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    {service.description}
                  </p>
                </div>
              );
            })}

          </div>
        </section>

        <section>

          <div className="mb-6 text-center">
            <span className="text-xs font-semibold uppercase tracking-[2px] text-emerald-300">
              Simple Process
            </span>

            <h2 className="mt-2 text-2xl font-bold text-white">
              How MediPlan Works
            </h2>

            <p className="mx-auto mt-2 max-w-lg text-sm text-slate-400">
              Five simple steps to create and manage your hospital floor plan.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-700/60 bg-soft/75 p-5 shadow-xl sm:p-6">

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">

              {workflow.map((step, index) => {
                const Icon = step.icon;

                return (
                  <div
                    key={step.title}
                    className="group relative rounded-xl border border-slate-700/50 bg-slate-900/20 p-4 transition-all duration-300 hover:border-emerald-400/40 hover:bg-emerald-400/5"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-400/10 text-sky-300 transition-colors group-hover:bg-emerald-400/10 group-hover:text-emerald-300">
                        <Icon size={21} />
                      </div>

                      <span className="text-xs font-bold tracking-wider text-slate-500">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="mt-4 text-sm font-semibold text-slate-100">
                      {step.title}
                    </h3>

                    <p className="mt-2 text-xs leading-5 text-slate-400">
                      {step.description}
                    </p>
                  </div>
                );
              })}

            </div>

          </div>
        </section>

      </div>
    </main>
  );
}

export default Services;