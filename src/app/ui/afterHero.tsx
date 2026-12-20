import { BeakerIcon, ArchiveBoxIcon, UserGroupIcon } from "@heroicons/react/24/outline";

const pillars = [
  { icon: BeakerIcon, number: "01", title: "Made with intention", description: "Thoughtful ingredients and considered craft in every expression." },
  { icon: ArchiveBoxIcon, number: "02", title: "Small batch spirit", description: "Carefully produced in small batches, with quality at the heart of it." },
  { icon: UserGroupIcon, number: "03", title: "Better together", description: "Created for good company, meaningful moments, and stories worth sharing." },
];

export function AfterHero() {
  return (
    <section className="w-full bg-[#f1ece4] px-5 py-14 text-[#211b18] sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
        {pillars.map(({ icon: Icon, number, title, description }) => (
          <article key={number} className="group border border-[#ded5ca] bg-[#faf8f4] px-6 py-8 transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:px-8 sm:py-10">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold tracking-[.22em] text-[#98766f]">{number} / THE VIRAGO WAY</span>
              <Icon className="h-7 w-7 text-[#823c43] transition group-hover:scale-110" />
            </div>
            <h2 className="mt-8 font-serif text-2xl sm:text-3xl">{title}</h2>
            <p className="mt-3 max-w-sm text-sm leading-7 text-[#71665e]">{description}</p>
            <div className="mt-7 h-px w-12 bg-[#a66a68] transition-all group-hover:w-20" />
          </article>
        ))}
      </div>
    </section>
  );
}