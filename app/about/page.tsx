import Link from "next/link";
import { team } from "@/data/team";
import { company } from "@/data/company";

const timeline = [
  {
    year: "1965",
    event: "Jack Dunavant Jr. founds the company in Halifax, VA after returning from the US Air Force. He holds a civil engineering degree from VMI and UVA. Early work: residential driveways, service station paving, local site work.",
  },
  {
    year: "1970s–80s",
    event: "The company grows from small local paving into full civil site contracting across Halifax County and the broader Southside Virginia region. A reputation for quality on public and private projects takes hold.",
  },
  {
    year: "1990s",
    event: "The second generation enters the business. Jack Dunavant III and Richard Dunavant join their father in running the company, expanding its capacity for larger industrial and commercial site work.",
  },
  {
    year: "1999",
    event: "Sarah Dunavant joins as Business Manager and brings the administrative side of the company into the computer age — one of the first major modernizations of the company's operations.",
  },
  {
    year: "2000s–2010s",
    event: "Dunavant Engineering establishes itself as a preferred civil sub for major industrial and commercial GCs in the Danville–Pittsylvania corridor. Industrial site work becomes 80–90% of the business.",
  },
  {
    year: "2020s",
    event: "The third generation — grandchildren of the founder — begins working alongside the family. Dunavant is simultaneously on-site at Hitachi Energy, Danville Regional Airport, and the new Sentara Halifax Regional Hospital.",
  },
  {
    year: "2025",
    event: "Dunavant Engineering marks 60 years in business. Jack Dunavant Jr., now 90 years old, still holds his active Professional Engineer license. The company is still growing.",
  },
];

const generationColors: Record<string, string> = {
  Founder: "bg-orange-600 text-white",
  Second: "bg-stone-700 text-white",
  Third: "bg-stone-500 text-white",
};

export default function AboutPage() {
  return (
    <>
      {/* HERO */}
      <section
        className="relative text-white py-20 bg-stone-900 overflow-hidden"
        style={{
          backgroundImage: "url('/paving-crew.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-stone-950/70" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-orange-300 text-xs uppercase tracking-widest mb-3 font-body font-medium">
            About Us
          </p>
          <h1 className="font-heading text-5xl md:text-6xl text-white mb-6 leading-none">
            Built in Halifax.
            <br />
            <span className="text-orange-300">Built to Last.</span>
          </h1>
          <p className="text-stone-300 text-lg max-w-2xl leading-relaxed font-body font-light">
            Sixty years of civil site work. Three generations of the same
            family. One county in Virginia where it all started.
          </p>
        </div>
      </section>

      {/* FOUNDING STORY */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-orange-700 text-xs uppercase tracking-widest font-medium mb-2 font-body">
                The Founding Story
              </p>
              <h2 className="font-heading text-4xl text-stone-900 mb-6">
                A Halifax Engineer Who Made His Own Work
              </h2>
              <div className="space-y-4 text-stone-700 leading-relaxed font-body">
                <p>
                  Jack Dunavant Jr. earned his engineering degree from Virginia
                  Military Institute and the University of Virginia, then served
                  his country in the US Air Force. When he came home to Halifax,
                  he found a region with few opportunities for a young civil
                  engineer.
                </p>
                <p>
                  Rather than leave, he built something. In 1965, with almost
                  nothing in the bank, he started Dunavant Engineering and
                  Construction. The early years were lean — there were times the
                  company couldn&apos;t make the water bill. The town manager
                  offered grace. Jack kept going.
                </p>
                <p>
                  The work grew. A driveway became a parking lot. A parking lot
                  became an industrial pad. A county job became a regional
                  reputation. Sixty years later, Dunavant Engineering is
                  simultaneously on-site at Hitachi Energy, Danville Regional
                  Airport, and the new Sentara Halifax Regional Hospital.
                </p>
                <p>
                  Jack Dunavant Jr. is 90 years old. He still holds his active
                  Professional Engineer license.
                </p>
              </div>
            </div>

            {/* Pull quote */}
            <div className="lg:pt-12">
              <div
                className="relative aspect-square overflow-hidden p-8 md:p-10 flex flex-col justify-end"
                style={{
                  backgroundImage: "url('/jack.jpg')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div
                  className="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-950/45 to-stone-950/10"
                  aria-hidden="true"
                />
                <div className="relative z-10 text-orange-300 text-5xl font-heading mb-4 leading-none">
                  "
                </div>
                <blockquote className="relative z-10 text-white text-xl leading-relaxed font-body font-light mb-6">
                  We&apos;re still growing. That&apos;s the best way I can put it.
                </blockquote>
                <p className="relative z-10 text-stone-300 text-sm uppercase tracking-wide font-body">
                  — Jack Dunavant Jr., Founder &amp; PE
                  <br />
                  <span className="text-stone-400">Gazette-Virginian, March 2025</span>
                </p>
              </div>

              <div className="mt-6 bg-orange-50 border border-orange-200 p-6">
                <p className="text-orange-700 text-xs uppercase tracking-widest font-medium mb-2 font-body">
                  Credentials
                </p>
                <ul className="space-y-2 text-stone-700 font-body text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-orange-700 font-bold mt-0.5">·</span>
                    Virginia Military Institute — Engineering
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-700 font-bold mt-0.5">·</span>
                    University of Virginia — Civil Engineering
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-700 font-bold mt-0.5">·</span>
                    US Air Force Veteran
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-700 font-bold mt-0.5">·</span>
                    Active Professional Engineer License (VA)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-700 font-bold mt-0.5">·</span>
                    VA Contractor License #{company.license.number} · {company.license.type}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="bg-stone-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <p className="text-orange-700 text-xs uppercase tracking-widest font-medium mb-2 font-body">
              60 Years
            </p>
            <h2 className="font-heading text-4xl text-stone-900">
              A Timeline
            </h2>
          </div>
          <div className="space-y-0">
            {timeline.map((item, i) => (
              <div
                key={item.year}
                className="grid grid-cols-[80px_1fr] md:grid-cols-[120px_1fr] gap-6 items-start"
              >
                <div className="pt-1 text-right">
                  <span className="font-heading text-lg text-orange-700">
                    {item.year}
                  </span>
                </div>
                <div className="border-l-2 border-stone-200 pl-6 pb-8 relative">
                  <div className="absolute -left-[5px] top-[6px] w-2 h-2 rounded-full bg-orange-700" />
                  <p className="text-stone-700 leading-relaxed font-body text-sm">
                    {item.event}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <p className="text-orange-700 text-xs uppercase tracking-widest font-medium mb-2 font-body">
              The Team
            </p>
            <h2 className="font-heading text-4xl text-stone-900 mb-4">
              Three Generations, One Company
            </h2>
            <p className="text-stone-600 max-w-2xl leading-relaxed font-body">
              Dunavant Engineering is not managed by a distant corporate office.
              The people running projects are the same family that started the
              company in 1965.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map((member) => (
              <div
                key={member.id}
                className="border border-stone-200 p-6 bg-stone-50"
              >
                {/* Avatar placeholder */}
                <div className="w-16 h-16 bg-stone-300 rounded-full mb-4 flex items-center justify-center">
                  <span className="font-heading text-xl text-stone-600">
                    {member.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h3 className="font-heading text-lg text-stone-900 leading-tight">
                    {member.name}
                  </h3>
                  <span
                    className={`shrink-0 text-xs uppercase tracking-wide px-2 py-0.5 font-medium ${generationColors[member.generation]}`}
                  >
                    {member.generation}
                  </span>
                </div>
                <p className="text-orange-700 text-xs uppercase tracking-wide font-medium mb-3 font-body">
                  {member.role}
                </p>
                <p className="text-stone-600 text-sm leading-relaxed font-body">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-stone-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-heading text-3xl text-white mb-2">
              Want to Work With Us?
            </h2>
            <p className="text-stone-400 font-body">
              Tell us about your project and we&apos;ll get back to you.
            </p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 bg-orange-600 hover:bg-orange-500 text-white font-heading text-sm uppercase tracking-widest px-8 py-4 transition-colors"
          >
            Request a Bid
          </Link>
        </div>
      </section>
    </>
  );
}
