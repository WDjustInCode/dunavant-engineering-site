import Link from "next/link";

const counties = [
  { name: "Halifax County", note: "Home base" },
  { name: "Pittsylvania County", note: "Primary work area" },
  { name: "Henry County", note: "" },
  { name: "Mecklenburg County", note: "" },
  { name: "Patrick County", note: "" },
  { name: "Franklin County", note: "" },
  { name: "Martinsville (City)", note: "" },
  { name: "Danville (City)", note: "Major project corridor" },
  { name: "South Boston (City)", note: "" },
  { name: "South Hill area", note: "" },
];

const majorProjects = [
  { name: "Hitachi Energy", location: "Danville, VA", region: "Danville Corridor" },
  { name: "Caesars Virginia Casino", location: "Danville, VA", region: "Danville Corridor" },
  { name: "Danville Regional Airport", location: "Danville, VA", region: "Danville Corridor" },
  { name: "White Mill", location: "Danville, VA", region: "Danville Corridor" },
  { name: "Sentara Halifax Regional Hospital", location: "South Boston, VA", region: "Halifax" },
  { name: "Huber Engineered Woods", location: "Halifax, VA", region: "Halifax" },
];

export default function ServiceAreaPage() {
  return (
    <>
      {/* HERO */}
      <section
        className="relative bg-stone-900 text-white py-20 overflow-hidden"
        style={{
          backgroundImage: "url('/office.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-stone-950/70" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-orange-300 text-xs uppercase tracking-widest mb-3 font-body font-medium">
            Where We Work
          </p>
          <h1 className="font-heading text-5xl md:text-6xl text-white mb-6 leading-none">
            Service Area
          </h1>
          <p className="text-stone-300 text-lg max-w-2xl leading-relaxed font-body font-light">
            Dunavant Engineering is based in Halifax, Virginia and serves the
            Southside Virginia region — from South Hill in the east to
            Martinsville in the west, and south to the North Carolina border.
          </p>
        </div>
      </section>

      {/* COVERAGE */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Map embed */}
            <div>
              <p className="text-orange-700 text-xs uppercase tracking-widest font-medium mb-4 font-body">
                Primary Coverage
              </p>
              <div className="border border-stone-200 overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d204424.25758748485!2d-79.1!3d36.85!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89b3e9a9d3bb7a5f%3A0x6d2e9c8e9a7c1b3a!2sHalifax%20County%2C%20VA!5e0!3m2!1sen!2sus!4v1710000000000!5m2!1sen!2sus"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Dunavant Engineering service area map"
                />
              </div>
              <p className="text-stone-400 text-xs font-body mt-2">
                Headquartered in Halifax, VA. Primary work in the Danville –
                Pittsylvania corridor.
              </p>
            </div>

            {/* Coverage detail */}
            <div>
              <p className="text-orange-700 text-xs uppercase tracking-widest font-medium mb-4 font-body">
                Counties &amp; Cities Served
              </p>
              <div className="space-y-2 mb-8">
                {counties.map((county) => (
                  <div
                    key={county.name}
                    className="flex items-center justify-between py-2 border-b border-stone-100"
                  >
                    <span className="text-stone-800 font-body text-sm">
                      {county.name}
                    </span>
                    {county.note && (
                      <span className="text-orange-700 text-xs uppercase tracking-wide font-medium font-body">
                        {county.note}
                      </span>
                    )}
                  </div>
                ))}
              </div>

              <div className="bg-stone-50 border border-stone-200 p-5">
                <p className="text-stone-700 text-sm font-body leading-relaxed">
                  <strong className="font-heading text-stone-900 text-base">
                    Large-scale industrial projects:
                  </strong>{" "}
                  We will travel beyond our primary service area for significant
                  industrial or commercial site work. Contact us to discuss your
                  project location and scope.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WORK BY REGION */}
      <section className="bg-stone-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-orange-700 text-xs uppercase tracking-widest font-medium mb-2 font-body">
              Where We&apos;ve Worked
            </p>
            <h2 className="font-heading text-4xl text-stone-900">
              Named Projects by Location
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {majorProjects.map((project) => (
              <div
                key={project.name}
                className="bg-white border border-stone-200 p-5 flex items-start justify-between gap-4"
              >
                <div>
                  <p className="font-heading text-base text-stone-900">
                    {project.name}
                  </p>
                  <p className="text-stone-500 text-sm font-body mt-1">
                    {project.location}
                  </p>
                </div>
                <span className="shrink-0 text-xs bg-stone-100 text-stone-600 uppercase tracking-wide px-2 py-1 font-medium font-body">
                  {project.region}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-orange-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-heading text-3xl text-white mb-2">
              Is Your Project in Our Territory?
            </h2>
            <p className="text-orange-100 font-body">
              Contact us with your project details and location.
            </p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 bg-white text-orange-700 hover:bg-stone-100 font-heading text-sm uppercase tracking-widest px-8 py-4 transition-colors"
          >
            Request a Bid
          </Link>
        </div>
      </section>
    </>
  );
}
