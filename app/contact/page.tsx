import BidForm from "@/components/BidForm";
import { company } from "@/data/company";

export default function ContactPage() {
  return (
    <>
      {/* HERO */}
      <section
        className="relative bg-stone-900 text-white py-20 overflow-hidden"
        style={{
          backgroundImage: "url('/bid.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center 70%",
        }}
      >
        <div className="absolute inset-0 bg-stone-950/70" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-orange-300 text-xs uppercase tracking-widest mb-3 font-body font-medium">
            Get in Touch
          </p>
          <h1 className="font-heading text-5xl md:text-6xl text-white mb-6 leading-none">
            Request a Bid
          </h1>
          <p className="text-stone-300 text-lg max-w-2xl leading-relaxed font-body font-light">
            Tell us about your project. We respond quickly and can get to the
            site fast — we&apos;re based right here in Halifax County.
          </p>
        </div>
      </section>

      {/* CONTACT CONTENT */}
      <section className="bg-stone-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Form — takes up 2 of 3 columns */}
            <div className="lg:col-span-2 bg-white border border-stone-200 p-8">
              <h2 className="font-heading text-2xl text-stone-900 mb-6">
                Project Inquiry
              </h2>
              <BidForm />
            </div>

            {/* Contact info sidebar */}
            <div className="space-y-6">
              {/* Direct contact */}
              <div className="bg-stone-900 text-white p-6">
                <p className="font-heading text-sm uppercase tracking-widest mb-4 text-stone-400">
                  Prefer to Call?
                </p>
                <a
                  href={`tel:${company.phone}`}
                  className="font-heading text-2xl text-orange-300 hover:text-orange-200 transition-colors block mb-1"
                >
                  {company.phone}
                </a>
                <a
                  href={`mailto:${company.email}`}
                  className="text-stone-400 text-sm hover:text-white transition-colors font-body"
                >
                  {company.email}
                </a>
              </div>

              {/* Address */}
              <div className="bg-white border border-stone-200 p-6">
                <p className="font-heading text-sm uppercase tracking-widest text-stone-500 mb-3">
                  Mailing Address
                </p>
                <address className="not-italic text-stone-700 font-body text-sm space-y-1">
                  <p>Dunavant Engineering</p>
                  <p>and Construction, Inc.</p>
                  <p className="pt-1">{company.address.street}</p>
                  <p>
                    {company.address.city}, {company.address.state}{" "}
                    {company.address.zip}
                  </p>
                </address>
              </div>

              {/* License badge */}
              <div className="bg-orange-50 border border-orange-200 p-6">
                <p className="font-heading text-sm uppercase tracking-widest text-orange-700 mb-3">
                  License &amp; Credentials
                </p>
                <ul className="space-y-2 text-stone-700 font-body text-sm">
                  <li>
                    <span className="text-stone-500">VA Contractor License</span>
                    <br />
                    <span className="font-medium">
                      #{company.license.number}
                    </span>
                  </li>
                  <li>
                    <span className="text-stone-500">Classification</span>
                    <br />
                    <span className="font-medium">{company.license.type}</span>
                  </li>
                  <li>
                    <span className="text-stone-500">PE License</span>
                    <br />
                    <span className="font-medium">
                      Active — Jack Dunavant Jr., PE
                    </span>
                  </li>
                  <li>
                    <span className="text-stone-500">Est.</span>
                    <br />
                    <span className="font-medium">
                      {company.founded} · {new Date().getFullYear() - company.founded}+ Years
                    </span>
                  </li>
                </ul>
              </div>

              {/* Map embed */}
              <div className="border border-stone-200 overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12715.0!2d-78.9238!3d36.7668!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89b3e9a0c1234567%3A0xabcdef1234567890!2sHalifax%2C%20VA%2024558!5e0!3m2!1sen!2sus!4v1710000000000!5m2!1sen!2sus"
                  width="100%"
                  height="200"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Halifax, VA location map"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
