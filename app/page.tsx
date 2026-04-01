import Link from "next/link";
import Image from "next/image";
import TrustBar from "@/components/TrustBar";
import ServiceCard from "@/components/ServiceCard";
import ProjectCard from "@/components/ProjectCard";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { company } from "@/data/company";

const featuredProjects = projects.filter((p) => p.featured);

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="bg-stone-900 text-white relative overflow-hidden">
        <Image
          src="/team.jpg"
          alt="Dunavant Engineering team standing in front of company trucks"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-stone-900/65" />
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,.05) 2px, rgba(255,255,255,.05) 4px)",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-36">
          <div className="max-w-3xl">
            <p className="text-orange-300 text-xs uppercase tracking-widest mb-4 font-medium font-body">
              Halifax, Virginia · Est. 1965
            </p>
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl text-white mb-6 leading-none">
              60 Years of Site Work in{" "}
              <span className="text-orange-300">Southside Virginia</span>
            </h1>
            <p className="text-stone-300 text-lg md:text-xl leading-relaxed mb-10 max-w-2xl font-body font-light">
              Grading, paving, excavation, and full civil site development for
              industrial, commercial, and institutional projects — from South Hill
              to Martinsville.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="bg-orange-600 hover:bg-orange-500 text-white font-heading text-sm uppercase tracking-widest px-8 py-4 transition-colors inline-block text-center"
              >
                Request a Bid
              </Link>
              <Link
                href="/projects"
                className="border border-stone-500 hover:border-white text-stone-300 hover:text-white font-heading text-sm uppercase tracking-widest px-8 py-4 transition-colors inline-block text-center"
              >
                View Our Work
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <TrustBar />

      {/* SERVICES */}
      <section className="bg-stone-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <p className="text-orange-700 text-xs uppercase tracking-widest font-medium mb-2 font-body">
              What We Do
            </p>
            <h2 className="font-heading text-4xl text-stone-900 mb-4">
              Civil Site Work, Start to Finish
            </h2>
            <p className="text-stone-600 max-w-2xl leading-relaxed font-body">
              From the first grade cut to final paving, Dunavant Engineering
              handles the full civil scope on industrial, commercial, and
              institutional projects across Southside Virginia.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-block border border-stone-300 hover:border-orange-700 text-stone-700 hover:text-orange-700 font-heading text-sm uppercase tracking-widest px-8 py-3 transition-colors"
            >
              All Services
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <p className="text-orange-700 text-xs uppercase tracking-widest font-medium mb-2 font-body">
              Current &amp; Recent Work
            </p>
            <h2 className="font-heading text-4xl text-stone-900 mb-4">
              Projects in the Field
            </h2>
            <p className="text-stone-600 max-w-2xl leading-relaxed font-body">
              Dunavant Engineering is currently on-site at some of the most
              significant construction projects in Southside Virginia.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/projects"
              className="inline-block border border-stone-300 hover:border-orange-700 text-stone-700 hover:text-orange-700 font-heading text-sm uppercase tracking-widest px-8 py-3 transition-colors"
            >
              All Projects
            </Link>
          </div>
        </div>
      </section>

      {/* ABOUT TEASER */}
      <section className="bg-stone-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-orange-700 text-xs uppercase tracking-widest font-medium mb-2 font-body">
                Our Story
              </p>
              <h2 className="font-heading text-4xl text-stone-900 mb-6">
                Built in Halifax. Built to Last.
              </h2>
              <p className="text-stone-700 leading-relaxed mb-4 font-body">
                Jack Dunavant Jr. came home to Halifax after serving in the US
                Air Force and earning an engineering degree from Virginia
                Military Institute and the University of Virginia. He found
                almost no work waiting for him. So he built his own company in
                1965.
              </p>
              <p className="text-stone-700 leading-relaxed mb-4 font-body">
                Sixty years later, three of his children and three of his
                grandchildren work alongside him. His crews are currently
                on-site at Hitachi Energy, Danville Regional Airport, and the
                new Sentara hospital. Jack still holds his active PE license at
                90 years old.
              </p>
              <p className="text-stone-700 leading-relaxed mb-8 font-body">
                That&apos;s not a corporate story. That&apos;s a Halifax story.
              </p>
              <Link
                href="/about"
                className="inline-block bg-stone-900 hover:bg-stone-800 text-white font-heading text-sm uppercase tracking-widest px-8 py-3 transition-colors"
              >
                Our History
              </Link>
            </div>
            <div className="bg-stone-900 p-8 md:p-10">
              <div className="space-y-6">
                {[
                  { num: "1965", label: "Year Founded" },
                  { num: "3", label: "Generations in the Business" },
                  { num: "6", label: "Service Types Offered" },
                  { num: "8+", label: "Named Projects on Record" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between border-b border-stone-700 pb-4 last:border-0 last:pb-0"
                  >
                    <span className="font-heading text-3xl text-orange-300">
                      {item.num}
                    </span>
                    <span className="text-stone-400 text-sm uppercase tracking-wide text-right font-body">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="bg-orange-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-4xl md:text-5xl text-white mb-4">
            Ready to Talk About Your Project?
          </h2>
          <p className="text-orange-100 mb-8 max-w-xl mx-auto leading-relaxed font-body">
            Call us or submit a bid request and we&apos;ll follow up quickly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href={`tel:${company.phone}`}
              className="bg-white text-orange-700 hover:bg-stone-100 font-heading text-lg uppercase tracking-widest px-8 py-4 transition-colors inline-block"
            >
              {company.phone}
            </a>
            <Link
              href="/contact"
              className="border-2 border-white text-white hover:bg-orange-500 font-heading text-sm uppercase tracking-widest px-8 py-4 transition-colors inline-block"
            >
              Request a Bid Online
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
