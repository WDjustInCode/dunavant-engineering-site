export type Service = {
  id: string;
  title: string;
  shortDesc: string;
  longDesc: string[];
  examples: string[];
};

export const services: Service[] = [
  {
    id: "grading-earthwork",
    title: "Grading & Earthwork",
    shortDesc:
      "Precision grading and earthmoving for industrial, commercial, and infrastructure projects at any scale.",
    longDesc: [
      "Grading and earthwork is the foundation of every project we take on. Since 1965, Dunavant Engineering has moved dirt across Southside Virginia for industrial pads, road beds, retention areas, and large-scale site preparation jobs that other contractors won't touch.",
      "We bring the equipment, the operators, and 60 years of soil knowledge to every job. Our crews know the terrain from Halifax to Danville — the clay profiles, the drainage challenges, the compaction requirements that separate a site that holds up from one that doesn't.",
      "Whether you're establishing a new industrial pad, regrading for drainage, or managing spoil from a large excavation, Dunavant has the capacity to handle it correctly the first time.",
    ],
    examples: [
      "Hitachi Energy facility — Danville, VA",
      "Huber Engineered Woods — Halifax, VA",
      "White Mill — Danville, VA",
    ],
  },
  {
    id: "excavation",
    title: "Excavation",
    shortDesc:
      "Deep excavation for foundations, utilities, and basements on commercial and industrial sites.",
    longDesc: [
      "Our excavation crews work on commercial foundations, utility corridors, underground infrastructure, and large-scale site clearing. We operate a full range of equipment from compact excavators for confined urban sites to large track excavators for open industrial work.",
      "Precision matters in excavation. We work closely with project engineers to hit grade, maintain shoring requirements, and keep schedules moving. If the project calls for dewatering, soil stabilization, or coordination with utility contractors, we've handled it.",
      "From the first cut to final haul, Dunavant manages the excavation process so your project doesn't stall at the ground level.",
    ],
    examples: [
      "Caesars Virginia Casino — Danville, VA",
      "Sentara Halifax Regional Hospital — South Boston, VA",
      "Danville Regional Airport",
    ],
  },
  {
    id: "paving",
    title: "Paving",
    shortDesc:
      "Asphalt paving for roads, parking lots, airport aprons, driveways, and commercial surfaces.",
    longDesc: [
      "Dunavant Engineering has been paving across Southside Virginia for six decades. From residential driveways in the early years to airport aprons and industrial facility access roads today, paving has been a core service since day one.",
      "We handle the full scope: subgrade prep, base course, binder, and surface. Our crews are experienced on commercial parking lots, access roads, airport pavements, and high-traffic industrial surfaces that need to carry heavy truck loads year-round.",
      "Every paving job starts with the base. We don't cut corners on subgrade preparation because the pavement is only as durable as what's underneath it.",
    ],
    examples: [
      "Danville Regional Airport — apron paving",
      "Kroger — Lynchburg, VA",
      "Halifax County High School — tennis courts",
    ],
  },
  {
    id: "site-utilities",
    title: "Site Utilities",
    shortDesc:
      "Underground utility installation including water, sewer, storm drainage, and site piping.",
    longDesc: [
      "Site utilities are the unseen infrastructure that determines whether a project functions correctly for decades. Dunavant Engineering installs underground water lines, sewer mains, storm drainage systems, and site piping for commercial and industrial projects throughout Southside Virginia.",
      "We work from civil engineer-designed drawings and coordinate directly with local authorities for tie-ins, inspections, and system acceptance. Our crews are experienced with both open-cut trenching and utility installation in congested site conditions.",
      "When your general contractor needs a reliable civil sub who can handle utilities without rework and callbacks, that's what Dunavant delivers.",
    ],
    examples: [
      "Industrial site development — Danville/Pittsylvania corridor",
      "Commercial site development — Halifax County",
    ],
  },
  {
    id: "demolition",
    title: "Demolition & Site Clearing",
    shortDesc:
      "Structural demolition, site clearing, and land preparation for new construction.",
    longDesc: [
      "Before a project can go vertical, the site has to be cleared and prepared. Dunavant Engineering handles structural demolition, clearing of existing improvements, and complete site preparation so that new construction can start on a clean pad.",
      "We've demolished and cleared sites from former industrial facilities to old structures making way for new institutional development. We manage debris removal, material sorting for recycling where required, and final grading to bring the site to a ready state.",
      "Our crews work efficiently and safely on demo projects, coordinating with GCs, owners, and local authorities to meet schedule and environmental requirements.",
    ],
    examples: [
      "Caesars Virginia Casino — Danville, VA (demolition + site work)",
    ],
  },
  {
    id: "site-development",
    title: "Site Development",
    shortDesc:
      "Turnkey civil site development combining grading, utilities, paving, and site improvements.",
    longDesc: [
      "For GCs and project owners who need a single civil contractor to handle the full site scope, Dunavant Engineering provides turnkey site development. We coordinate grading, earthwork, utilities, paving, and site improvements as an integrated package rather than separate subcontracts.",
      "This approach simplifies the general contractor's job: one point of contact for the civil scope, one team that knows the full site from day one, and no gaps between sub-contractors on grade, pipe, and pavement.",
      "Our 60-year track record on industrial and commercial sites in Southside Virginia means we understand the sequencing, the coordination requirements, and the quality standards that major institutional and industrial owners expect.",
    ],
    examples: [
      "Hitachi Energy facility — Danville, VA",
      "Sentara Halifax Regional Hospital — South Boston, VA",
      "White Mill — Danville, VA",
    ],
  },
];
