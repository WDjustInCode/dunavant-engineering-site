import Link from "next/link";
import { services } from "@/data/services";

export default function ServicesPage() {
  return (
    <>
      {/* HERO */}
      <section
        className="relative bg-stone-900 text-white py-20 overflow-hidden"
        style={{
          backgroundImage: "url('/services.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center 70%",
        }}
      >
        <div className="absolute inset-0 bg-stone-950/70" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-orange-300 text-xs uppercase tracking-widest mb-3 font-body font-medium">
            What We Do
          </p>
          <h1 className="font-heading text-5xl md:text-6xl text-white mb-6 leading-none">
            Civil Site Work,
            <br />
            <span className="text-orange-300">Start to Finish</span>
          </h1>
          <p className="text-stone-300 text-lg max-w-2xl leading-relaxed font-body font-light">
            Dunavant Engineering has been providing civil site work in Southside
            Virginia since 1965. Below are the services we deliver on every
            project type — from industrial pads to airport paving.
          </p>
        </div>
      </section>

      {/* SERVICES LIST */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {services.map((service, i) => (
              <div
                key={service.id}
                id={service.id}
                className={`grid grid-cols-1 lg:grid-cols-5 gap-10 items-start ${
                  i % 2 !== 0 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Number + Title column */}
                <div className="lg:col-span-2">
                  <div className="sticky top-24">
                    <span className="font-heading text-7xl text-stone-100 leading-none block mb-2">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h2 className="font-heading text-3xl text-stone-900 mb-4">
                      {service.title}
                    </h2>
                    <p className="text-stone-500 font-body text-sm leading-relaxed italic">
                      {service.shortDesc}
                    </p>

                    {/* Example projects */}
                    {service.examples.length > 0 && (
                      <div className="mt-6">
                        <p className="text-orange-700 text-xs uppercase tracking-widest font-medium mb-3 font-body">
                          Example Projects
                        </p>
                        <ul className="space-y-1">
                          {service.examples.map((ex) => (
                            <li
                              key={ex}
                              className="text-stone-600 text-sm font-body flex items-start gap-2"
                            >
                              <span className="text-orange-700 mt-1">·</span>
                              {ex}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>

                {/* Description column */}
                <div className="lg:col-span-3 border-l-2 border-stone-100 pl-10">
                  <div className="space-y-4">
                    {service.longDesc.map((para, j) => (
                      <p
                        key={j}
                        className="text-stone-700 leading-relaxed font-body"
                      >
                        {para}
                      </p>
                    ))}
                  </div>
                </div>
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
              Need a Scope You Don&apos;t See Here?
            </h2>
            <p className="text-orange-100 font-body">
              Contact us to discuss your project. We handle a wide range of
              civil site work beyond this list.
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
