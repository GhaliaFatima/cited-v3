import { Heading, Reveal } from "./ui";

// Scholars we have built for. Placeholders for now: names, photos and links get replaced with the real portfolio.
type Scholar = { name: string; title: string; place: string; built: string[]; img: string; site: string; url?: string };
const SCHOLARS: Scholar[] = [
  { name: "Dr. Sarah Collins", title: "Associate Professor of Public Health", place: "University name", built: ["Scholar website", "Google Scholar and ORCID clean up", "Monthly posts"], img: "img/sarah.webp", site: "sarahcollins.com" },
  { name: "Dr. James Whitaker", title: "Professor of Physics", place: "University name", built: ["Scholar website", "Merged Scopus IDs", "Google ranking"], img: "img/james.webp", site: "jameswhitaker.com" },
  { name: "Dr. Omar Al Hashimi", title: "Assistant Professor of Finance", place: "University name", built: ["Scholar website", "LinkedIn set up", "ResearchGate set up"], img: "img/omar.webp", site: "omaralhashimi.com" },
];

function SiteMock({ s }: { s: Scholar }) {
  const [first, ...rest] = s.name.replace(/^Dr\.\s*/, "").split(" ");
  return (
    <div className="overflow-hidden rounded-2xl border bg-white">
      <div className="flex items-center gap-1.5 border-b bg-[#F4F5F7] px-3.5 py-2">
        <span className="h-2 w-2 rounded-full bg-[#E1E3E8]" /><span className="h-2 w-2 rounded-full bg-[#E1E3E8]" /><span className="h-2 w-2 rounded-full bg-[#E1E3E8]" />
        <span className="ml-2 truncate rounded-full bg-white px-2.5 py-0.5 text-[11px] text-muted-foreground">{s.site}</span>
      </div>
      <div className="flex gap-4 p-4">
        <img src={s.img} alt="" loading="lazy" className="h-20 w-16 shrink-0 rounded-lg object-cover object-top" />
        <div className="min-w-0">
          <p className="truncate text-lg font-medium leading-tight tracking-[-0.02em]">Dr. {first} <span className="serif-em">{rest.join(" ")}</span></p>
          <p className="mt-1 truncate text-xs text-muted-foreground">{s.title}</p>
          <div className="mt-3 flex gap-1.5">
            {["Research", "Publications", "Contact"].map((t, n) => (
              <span key={t} className={`rounded-full px-2.5 py-1 text-[10px] ${n === 0 ? "bg-primary text-white" : "border text-muted-foreground"}`}>{t}</span>
            ))}
          </div>
        </div>
      </div>
      <div className="space-y-1.5 border-t px-4 py-3">
        <span className="block h-1.5 w-4/5 rounded-full bg-[#EEF0F3]" />
        <span className="block h-1.5 w-3/5 rounded-full bg-[#EEF0F3]" />
      </div>
    </div>
  );
}

export function OurScholars() {
  return (
    <section id="work" className="border-y bg-paper">
      <div className="mx-auto max-w-7xl px-5 py-28 sm:px-8 sm:py-36">
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <Reveal><Heading before="Scholars we have" em="built" after=" for" className="max-w-3xl" /></Reveal>
          <Reveal><p className="max-w-sm text-lg text-muted-foreground lg:justify-self-end">Each one started as a CV. Now it is a website people find first.</p></Reveal>
        </div>

        <div className="mt-14 space-y-5">
          {SCHOLARS.map((s, i) => (
            <Reveal key={s.name} delay={i * 0.06}>
              <article className="group grid items-center gap-6 rounded-[28px] border bg-white p-4 transition-shadow hover:shadow-[0_20px_50px_-30px_rgba(11,18,48,0.35)] sm:p-5 md:grid-cols-[180px_1fr] lg:grid-cols-[200px_1fr_360px]">
                <div className="aspect-[4/5] overflow-hidden rounded-[20px] bg-tint md:aspect-auto md:h-full md:min-h-[220px]">
                  <img src={s.img} alt={s.name} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]" />
                </div>
                <div className="px-1 md:px-2">
                  <h3 className="display text-3xl sm:text-4xl">{s.name}</h3>
                  <p className="mt-2 text-[15px] text-muted-foreground">{s.title}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {s.built.map((b) => <li key={b} className="rounded-full bg-tint px-3.5 py-1.5 text-sm text-primary">{b}</li>)}
                  </ul>
                  {s.url ? (
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-white hover:bg-primary">Visit {s.site} <span aria-hidden>↗</span></a>
                  ) : (
                    <span className="mt-6 inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm text-muted-foreground">{s.site} <span aria-hidden>↗</span></span>
                  )}
                </div>
                <div className="hidden lg:block"><SiteMock s={s} /></div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
