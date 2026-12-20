import { BeakerIcon, ArchiveBoxIcon, UserGroupIcon } from "@heroicons/react/24/outline";

const pillars = [
  {
    icon: BeakerIcon,
    number: "01",
    title: "Made with intention",
    description: "Thoughtful ingredients and considered craft in every expression.",
  },
  {
    icon: ArchiveBoxIcon,
    number: "02",
    title: "Small batch spirit",
    description: "Carefully produced in small batches, with quality at the heart of it.",
  },
  {
    icon: UserGroupIcon,
    number: "03",
    title: "Better together",
    description: "Created for good company, meaningful moments, and stories worth sharing.",
  },
];

export function AfterHero() {
  return (
    <section className="relative overflow-hidden bg-[#f2eee7] px-5 py-16 text-[#211b18] sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3 md:gap-5">
        {pillars.map(({ icon: Icon, number, title, description }) => (
          <article key={number} className="group relative border border-[#ded6cb] bg-white/55 px-7 py-9 transition duration-500 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_45px_rgba(40,28,20,0.08)] sm:px-9">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold tracking-[0.25em] text-[#9a7770]">{number} / THE VIRAGO WAY</span>
              <Icon className="h-7 w-7 text-[#853b42] transition-transform duration-500 group-hover:scale-110" />
            </div>
            <h2 className="mt-9 font-serif text-2xl tracking-tight sm:text-3xl">{title}</h2>
            <p className="mt-4 max-w-sm text-sm leading-7 text-[#71665e]">{description}</p>
            <div className="mt-8 h-px w-12 bg-[#9b5a5d] transition-all duration-500 group-hover:w-20" />
          </article>
        ))}
      </div>
    </section>
  );
}