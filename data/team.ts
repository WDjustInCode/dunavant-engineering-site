export type TeamMember = {
  id: string;
  name: string;
  role: string;
  bio: string;
  generation: "Founder" | "Second" | "Third";
};

export const team: TeamMember[] = [
  {
    id: "jack-jr",
    name: "Jack Dunavant Jr.",
    role: "Founder",
    generation: "Founder",
    bio: "Jack Dunavant Jr. founded the company in 1965 after returning to Halifax following his service in the US Air Force and earning an engineering degree from Virginia Military Institute and the University of Virginia. Finding few opportunities in Southside Virginia at the time, he chose to build one — and in doing so, built a company that has never left. Now in his ninth decade, Jack still holds his active Professional Engineer license.",
  },
  {
    id: "jack-iii",
    name: "Jack Dunavant III",
    role: "Owner",
    generation: "Second",
    bio: "Jack III grew up working alongside his father and has spent his career leading field operations and project execution. He manages the company's major industrial and institutional projects across the Danville–Pittsylvania corridor and the broader Southside Virginia region.",
  },
  {
    id: "richard-dunavant",
    name: "Richard Dunavant",
    role: "Co-Owner",
    generation: "Second",
    bio: "Richard Dunavant has been integral to the company's growth from a local paving contractor into a full-scope civil site contractor capable of handling the region's most demanding industrial projects. He oversees operations alongside his brother Jack.",
  },
  {
    id: "sarah-dunavant",
    name: "Sarah Dunavant",
    role: "Business Manager",
    generation: "Second",
    bio: "Sarah joined the company in 1999 and modernized the business side of the operation, bringing Dunavant Engineering's administrative systems into the computer age. She serves as Business Manager and President of Dunavant Enterprises, handling the day-to-day business operations that keep projects running smoothly.",
  },
  {
    id: "jackson-dunavant",
    name: "Jackson Dunavant",
    role: "Field Operations",
    generation: "Third",
    bio: "The third generation is now working alongside the founders. Jackson Dunavant brings a new generation's energy to the company's field operations, continuing a family tradition that spans six decades.",
  },
  {
    id: "epps-grandsons",
    name: "Matthew & Kyle Epps",
    role: "Field Operations",
    generation: "Third",
    bio: "Matthew and Kyle Epps, grandsons of the founder, are part of the third generation now actively working in the business — a testament to a family that doesn't just own the company, but works it.",
  },
];
