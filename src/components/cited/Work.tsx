import { Heading, Reveal } from "./ui";

// Scholars we have built for. All placeholders for now; replace with the real portfolio.
type Scholar = { name: string; title: string; built: string; img?: string; site: string; url?: string };
const SCHOLARS: Scholar[] = [
  { name: "Dr. Sarah Collins", title: "Associate Professor of Public Health", built: "Website, Scholar and ORCID clean up, monthly posts", site: "sarahcollins.com" },
  { name: "Dr. James Whitaker", title: "Professor of Physics", built: "Website, merged Scopus IDs, Google ranking", site: "jameswhitaker.com" },
  { name: "Dr. Omar Al Hashimi", title: "Assistant Professor of Finance", built: "Website, LinkedIn and ResearchGate set up", site: "omaralhashimi.com" },
];

function SitePill({ site }: { site: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-medium text-foreground">
      <span className="h-1.5 w-1.5 rounded-full bg-primary" />
      {site}
    </span>
  );
}

export function OurScholars() {
  return (
    <section id="work" className="mx-auto max-w-7xl px-5 py-28 sm:px-8 sm:py-36">
      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-end">
        <Reveal><Heading before="Scholars we have" em="built" after=" for" className="max-w-3xl" /></Reveal>
        <Reveal><p className="max-w-sm text-lg text-muted-foreground lg:justify-self-end">Each one started as a CV. Now it is a website people find first.</p></Reveal>
      </div>


      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {SCHOLARS.map((s, i) => (
          <Reveal key={s.name} delay={i * 0.08}>
            <div className="group">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.6rem] bg-paper">
                {s.img ? (
                  <img src={s.img} alt={s.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]" />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-tint">
                    <span className="serif-em text-[7rem] leading-none text-primary/80">{s.name.replace(/^(Prof\. )?Dr\.\s*/, "").split(" ").filter((p) => /^[A-Z]/.test(p)).map((p) => p[0]).slice(0, 2).join("")}</span>
                  </div>
                )}
                <div className="absolute bottom-4 left-4"><SitePill site={s.site} /></div>
              </div>
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <p className="text-xl font-medium tracking-[-0.02em]">{s.name}</p>
                  <p className="mt-1 text-[15px] text-muted-foreground">{s.title}</p>
                </div>
                {s.url ? (
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="mt-0.5 shrink-0 rounded-full border px-4 py-2 text-sm hover:border-primary hover:bg-primary hover:text-white">Visit <span aria-hidden>↗</span></a>
                ) : (
                  <span className="mt-0.5 shrink-0 rounded-full border px-4 py-2 text-sm text-muted-foreground">Soon</span>
                )}
              </div>
              <p className="mt-4 border-t pt-4 text-[15px] text-muted-foreground">{s.built}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
