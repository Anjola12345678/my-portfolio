import { skills, certifications } from "../data/portfolio";
import { SectionEyebrow } from "./About";

const colorMap = {
  primary: "bg-primary/10 text-primary border-primary/20",
  teal: "bg-teal/10 text-teal border-teal/20",
  amber: "bg-amber/10 text-amber border-amber/20",
};

const dotMap = {
  primary: "bg-primary",
  teal: "bg-teal",
  amber: "bg-amber",
};

export default function Skills() {
  return (
    <section id="skills" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <SectionEyebrow label="02 · Skills" />
        <h2 className="mt-6 font-display font-bold text-3xl sm:text-4xl text-ink max-w-xl">
          Tools I reach for when building things
        </h2>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {skills.map((group, i) => (
            <div
              key={group.category}
              data-aos="fade-up"
              data-aos-delay={i * 100}
              className="rounded-2xl border border-line p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-full ${dotMap[group.color]}`} />
                <h3 className="font-display font-semibold text-ink">{group.category}</h3>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${colorMap[group.color]}`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16" data-aos="fade-up">
          <h3 className="font-display font-semibold text-ink">Certifications</h3>
          <div className="mt-5 grid sm:grid-cols-2 gap-4">
            {certifications.map((c) => (
              <div key={c.name} className="flex items-start gap-3 rounded-xl bg-paper-soft border border-line p-4">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-paper text-xs font-mono">
                  ✓
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink leading-snug">{c.name}</p>
                  <p className="text-xs text-ink-soft mt-0.5">
                    {c.issuer} · {c.year}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
