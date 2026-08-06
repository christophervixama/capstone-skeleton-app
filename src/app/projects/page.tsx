export default function ProjectsPage() {
    const projects = [
      { id: 1, title: "E-Commerce Pipeline", desc: "A robust online checkout flow skeleton.", tech: "Next.js, Tailwind" },
      { id: 2, title: "Analytics Engine", desc: "Real-time metrics aggregator service panel.", tech: "TypeScript, Node.js" },
      { id: 3, title: "Task Workflow UI", desc: "Responsive administrative interface layout.", tech: "React, CSS Variables" },
    ];
  
    return (
      <div className="space-y-6">
        <header>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Project Showcase</h1>
          <p className="mt-1 text-sm text-slate-500">A responsive grid demonstration optimized for mobile and desktop screens.</p>
        </header>
  
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <div key={project.id} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">{project.title}</h2>
                <p className="mt-2 text-sm text-slate-600 line-clamp-3">{project.desc}</p>
              </div>
              <div className="mt-4 pt-4 border-t border-slate-100">
                <span className="inline-flex items-center rounded-md bg-indigo-50 px-2 py-1 text-xs font-medium text-indigo-700 ring-1 ring-inset ring-indigo-700/10">
                  {project.tech}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  