import { Project, categoryColors } from "@/data/projects";

// Background gradients by category — used when no photo is available
const categoryGradients: Record<string, string> = {
  Industrial: "from-stone-800 to-stone-600",
  Institutional: "from-stone-700 to-stone-500",
  Aviation: "from-stone-900 to-stone-700",
  Commercial: "from-orange-900 to-stone-700",
  Historical: "from-stone-600 to-stone-400",
};

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const gradient = categoryGradients[project.category] ?? "from-stone-800 to-stone-600";
  const tagColor = categoryColors[project.category];

  return (
    <div className="bg-white border border-stone-200 overflow-hidden group hover:shadow-lg transition-shadow">
      {/* Image area — gradient placeholder */}
      <div
        className={`h-48 bg-gradient-to-br ${gradient} relative flex items-end p-4`}
      >
        {/* Status badge */}
        {project.status === "Active" && (
          <span className="absolute top-3 right-3 bg-orange-600 text-white text-xs uppercase tracking-wide px-2 py-1 font-medium">
            Active Project
          </span>
        )}
        {/* Location */}
        <p className="text-white/70 text-xs uppercase tracking-wider">
          {project.location}
        </p>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-3">
          <h3 className="font-heading text-base text-stone-900 tracking-wide uppercase leading-tight">
            {project.name}
          </h3>
          <span
            className={`shrink-0 text-xs uppercase tracking-wide px-2 py-1 font-medium ${tagColor}`}
          >
            {project.category}
          </span>
        </div>
        <p className="text-stone-600 text-sm leading-relaxed">
          {project.shortDesc}
        </p>
        {/* Service tags */}
        <div className="mt-4 flex flex-wrap gap-1">
          {project.services.map((s) => (
            <span
              key={s}
              className="text-xs text-stone-500 bg-stone-100 px-2 py-0.5"
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
