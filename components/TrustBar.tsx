import { company } from "@/data/company";

export default function TrustBar() {
  return (
    <div className="bg-orange-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {company.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center">
              <span className="font-heading text-xl md:text-2xl tracking-wide text-white">
                {stat.value}
              </span>
              <span className="text-orange-100 text-xs uppercase tracking-widest mt-1">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
