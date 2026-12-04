const projects = [
  {
    title: "Amaze",
    subtitle: "Fleet Management ERP & Mobile Applications",
    overview:
      "A connected fleet operations suite for drivers, suppliers, and office teams—linking field activity with the booking, purchasing, and billing workflows behind it.",
    stack: ["Laravel", "Filament", "React", "PostgreSQL", "Redis"],
    highlights: [
      "Connected Bunk, Supplier, and Driver apps to APIs for sign-in, bunk scanning, bookings, trip updates, supplier statements, document access, and push notifications.",
      "Extended the ERP across purchases, tariffs, contracts, master data, billing, and invoice calculations, with React interfaces for supervisors and business reports.",
      "Automated booking and trip communications with queued email and SMS, and generated invoices and operational documents as PDFs.",
      "Integrated Google Maps, Parivahan, e-Invoicing, Razorpay, and Tally. For AmazeGo, delivered API and notification work alongside payment integration and ERP-side payment calculations.",
    ],
  },
  {
    title: "Kalyan CLAP",
    subtitle: "Employee Appreciation Platform",
    overview:
      "An employee recognition product that brings appreciation posts and notifications together with the administration tools needed to manage users and conversations.",
    stack: ["React", "Laravel", "Filament", "PostgreSQL"],
    highlights: [
      "Built the React experience for forms, recognition posts, and notification views, wiring the interface to APIs with Redux and Tailwind CSS.",
      "Developed Laravel endpoints and Filament admin tools for users, posts, and comments, with role-based access to administrative actions.",
      "Added real-time notification updates through Pusher and Laravel Reverb, keeping activity visible as it happens.",
    ],
  },
  {
    title: "Camino",
    subtitle: "Internal Management Platform",
    overview:
      "An internal workspace for coordinating employee time, leave, and team communication in one place.",
    stack: ["Laravel", "Filament", "Livewire", "Superset"],
    highlights: [
      "Created timesheet and leave-request flows, including approvals and reporting that compares planned hours with recorded time.",
      "Contributed to a live internal chat built with Livewire and Laravel Reverb, and to timesheet dashboards in Apache Superset.",
    ],
  },
];

export default function Projects() {
  return (
    <section className="relative bg-[#04081A] text-white py-12 md:py-16">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(50,50,70,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(50,50,70,0.12)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_40%,#000_60%,transparent_100%)] pointer-events-none" />

      <div className="relative container mx-auto px-4 md:px-6 max-w-6xl">
        <div className="text-center mb-8 md:mb-10">
          <h2 className="inline-block py-1 text-4xl leading-[1.2] md:text-5xl font-bold bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent mb-4">
            Projects
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A closer look at products I have helped shape—from fleet operations and employee recognition to the tools teams rely on every day.
          </p>
        </div>

        <div className="space-y-6">
          {projects.map((project) => (
            <article
              key={project.title}
              className="overflow-hidden rounded-2xl border border-gray-800 bg-gray-900/70 shadow-xl"
            >
              <div className="p-6 md:p-8 flex flex-col">
                <h3 className="text-2xl md:text-3xl font-bold text-white">
                  {project.title}
                </h3>
                <p className="mt-1 text-teal-300 font-medium">
                  {project.subtitle}
                </p>

                <p className="mt-3 max-w-4xl text-gray-300 leading-relaxed">
                  {project.overview}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <h4 className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">
                  Selected contributions
                </h4>
                <ul className="mt-3 space-y-3 text-sm md:text-base text-gray-300 leading-relaxed">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
