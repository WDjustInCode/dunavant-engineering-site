export type ProjectCategory =
  | "Industrial"
  | "Institutional"
  | "Aviation"
  | "Commercial"
  | "Historical";

/** Hero background for `/projects` — file lives in `public/` */
export const projectsPageHeroImage = "/projects3.jpg";

export type Project = {
  id: string;
  name: string;
  client?: string;
  location: string;
  category: ProjectCategory;
  shortDesc: string;
  services: string[];
  status: "Active" | "Completed" | "Historical";
  featured: boolean;
};

export const projects: Project[] = [
  {
    id: "hitachi-energy",
    name: "Hitachi Energy Manufacturing Facility",
    location: "Danville, VA",
    category: "Industrial",
    shortDesc:
      "Civil site work for Hitachi Energy's major manufacturing facility expansion in the Danville industrial corridor — one of the region's most significant industrial investments.",
    services: ["Grading & Earthwork", "Site Development", "Site Utilities"],
    status: "Active",
    featured: true,
  },
  {
    id: "sentara-hospital",
    name: "Sentara Halifax Regional Hospital",
    location: "South Boston, VA",
    category: "Institutional",
    shortDesc:
      "Site preparation and civil work for the new Sentara Halifax Regional Hospital campus — the largest healthcare facility investment in Halifax County in decades.",
    services: ["Grading & Earthwork", "Excavation", "Site Utilities", "Paving"],
    status: "Active",
    featured: true,
  },
  {
    id: "danville-airport",
    name: "Danville Regional Airport",
    location: "Danville, VA",
    category: "Aviation",
    shortDesc:
      "Two concurrent site work and paving projects at Danville Regional Airport, requiring coordination with FAA standards and airport operations.",
    services: ["Paving", "Grading & Earthwork", "Site Development"],
    status: "Active",
    featured: true,
  },
  {
    id: "caesars-virginia",
    name: "Caesars Virginia Casino",
    location: "Danville, VA",
    category: "Industrial",
    shortDesc:
      "Demolition and complete site preparation for the Caesars Virginia Casino development — one of the largest private construction projects in Southside Virginia history.",
    services: ["Demolition & Site Clearing", "Grading & Earthwork", "Site Development"],
    status: "Completed",
    featured: false,
  },
  {
    id: "white-mill",
    name: "White Mill Industrial Development",
    location: "Danville, VA",
    category: "Industrial",
    shortDesc:
      "Full civil site development for the White Mill redevelopment project, converting a former industrial site into a modern commercial facility.",
    services: ["Grading & Earthwork", "Site Utilities", "Paving"],
    status: "Completed",
    featured: false,
  },
  {
    id: "huber-engineered-woods",
    name: "Huber Engineered Woods Facility",
    location: "Halifax, VA",
    category: "Industrial",
    shortDesc:
      "Site grading and civil work for Huber Engineered Woods' Halifax County manufacturing facility — a large-scale industrial site in our home county.",
    services: ["Grading & Earthwork", "Site Development"],
    status: "Completed",
    featured: false,
  },
  {
    id: "kroger-boonsboro",
    name: "Kroger — Boonsboro Road",
    location: "Lynchburg, VA",
    category: "Commercial",
    shortDesc:
      "Parking lot paving and site improvements for a major grocery retail location on Boonsboro Road.",
    services: ["Paving", "Grading & Earthwork"],
    status: "Completed",
    featured: false,
  },
  {
    id: "halifax-high-school",
    name: "Halifax County High School",
    location: "Halifax, VA",
    category: "Historical",
    shortDesc:
      "Tennis court paving for Halifax County High School — one of Dunavant Engineering's early community projects, still in use decades later.",
    services: ["Paving"],
    status: "Historical",
    featured: false,
  },
];

export const categoryColors: Record<ProjectCategory, string> = {
  Industrial: "bg-orange-600 text-white",
  Institutional: "bg-stone-700 text-white",
  Aviation: "bg-stone-900 text-white",
  Commercial: "bg-stone-500 text-white",
  Historical: "bg-stone-400 text-white",
};
