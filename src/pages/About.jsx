import {
  Brain,
  Code2,
  Building2,
  Sparkles,
  Layers3,
  Workflow,
} from "lucide-react";

const technologies = [
  {
    name: "React.js",
    description: "Interactive user interfaces",
    icon: Code2,
    color: "text-sky-300",
    bg: "bg-sky-400/10",
  },
  {
    name: "Vite",
    description: "Fast development and builds",
    icon: Sparkles,
    color: "text-purple-300",
    bg: "bg-purple-400/10",
  },
  {
    name: "JavaScript",
    description: "Application functionality",
    icon: Brain,
    color: "text-yellow-300",
    bg: "bg-yellow-400/10",
  },
  {
    name: "CSS3",
    description: "Responsive interface styling",
    icon: Layers3,
    color: "text-pink-300",
    bg: "bg-pink-400/10",
  },
  {
    name: "Node.js",
    description: "Backend and API integration",
    icon: Workflow,
    color: "text-emerald-300",
    bg: "bg-emerald-400/10",
  },
];

function About() {
  return (
    <main className="relative min-h-screen overflow-hidden px-4 pb-12 pt-28 sm:px-6 md:px-10 md:pt-32">
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-sky-400/10 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-20 h-96 w-96 rounded-full bg-emerald-400/10 blur-[110px]" />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col gap-8">
        <section className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[2px] text-sky-300">
            Who We Are
          </span>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            About MediPlan
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-400">
            Smarter hospital infrastructure planning through intelligent
            design, efficient space management, and AI-powered visualization.
          </p>
        </section>

        <section className="group relative overflow-hidden rounded-xl border border-slate-700/60 bg-soft/75 p-6 transition-all duration-300 hover:border-sky-400/40 hover:bg-[#1b3448] sm:p-7">
          <div className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full bg-sky-400/10 blur-3xl" />

          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-sky-400/10 text-sky-300 ring-1 ring-sky-300/20">
              <Building2 size={28} />
            </div>

            <div>
              <h2 className="text-xl font-semibold text-white">
                Intelligent Hospital Planning
              </h2>

              <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-300">
                MediPlan is an AI-powered hospital planning platform that
                generates optimized floor layouts based on infrastructure
                requirements. It simplifies department organization, improves
                space utilization, and helps visualize efficient hospital
                environments.
              </p>
            </div>
          </div>
        </section>

        <section>
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-300">
              <Code2 size={21} />
            </div>

            <div>
              <h2 className="text-xl font-semibold text-white">
                Technology Stack
              </h2>
              <p className="text-xs text-slate-400">
                Technologies powering MediPlan
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {technologies.map((tech) => {
              const Icon = tech.icon;

              return (
                <div
                  key={tech.name}
                  className="group flex items-center gap-4 rounded-xl border border-slate-700/60 bg-soft/75 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/40 hover:bg-[#1b3448]"
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${tech.bg} ${tech.color}`}
                  >
                    <Icon size={22} />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-slate-100">
                      {tech.name}
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">
                      {tech.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}

export default About;