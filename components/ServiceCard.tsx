import Link from "next/link";
import { Service } from "@/data/services";

const iconPaths: Record<string, string> = {
  "grading-earthwork": "/grading.svg",
  excavation: "/excavation.svg",
  paving: "/paving.svg",
  "site-utilities": "/utilities.svg",
  demolition: "/clearing.svg",
  "site-development": "/site.svg",
};

type ServiceCardProps = {
  service: Service;
  variant?: "default" | "featured";
};

export default function ServiceCard({ service, variant = "default" }: ServiceCardProps) {
  const iconSrc = iconPaths[service.id];
  const isUtilities = service.id === "site-utilities";
  const iconSizeClass = isUtilities ? "w-9 h-9" : "w-11 h-11";

  return (
    <div className="border border-stone-200 bg-white p-6 flex flex-col group hover:border-orange-700 hover:shadow-md transition-all">
      <div className="text-orange-700 mb-4 w-12 h-12 flex items-center justify-center">
        {iconSrc ? (
          <span
            aria-hidden="true"
            className={`${iconSizeClass} bg-orange-700`}
            style={{
              WebkitMaskImage: `url(${iconSrc})`,
              maskImage: `url(${iconSrc})`,
              WebkitMaskRepeat: "no-repeat",
              maskRepeat: "no-repeat",
              WebkitMaskPosition: "center",
              maskPosition: "center",
              WebkitMaskSize: "contain",
              maskSize: "contain",
            }}
          />
        ) : null}
      </div>
      <h3 className="font-heading text-lg text-stone-900 tracking-wide uppercase mb-2">
        {service.title}
      </h3>
      <p className="text-stone-600 text-sm leading-relaxed flex-1">
        {service.shortDesc}
      </p>
      <Link
        href={`/services#${service.id}`}
        className="mt-4 text-orange-700 text-sm font-medium uppercase tracking-wide hover:text-orange-600 transition-colors"
      >
        Learn More →
      </Link>
    </div>
  );
}
