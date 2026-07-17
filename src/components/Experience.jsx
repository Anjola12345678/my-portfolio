import { experience, education } from "../data/portfolio";
import { SectionEyebrow } from "./About";

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-paper-soft">
      <div className="max-w-6xl mx-auto px-6">
        <SectionEyebrow label="03 · Experience" />
        {/* <h2 className="mt-6 font-display font-bold text-3xl sm:text-4xl text-ink max-w-xl">
          Where I've worked and studied
        </h2> */}
        <h2 className="mt-6 font-display font-bold text-3xl sm:text-4xl text-ink max-w-xl">
          Professional Experience
        </h2>

        <div className="mt-12 relative border-l border-line pl-8 space-y-12 max-w-3xl">
          {experience.map((job, i) => (
            <div key={job.company} data-aos="fade-up" data-aos-delay={i * 100}>
              <TimelineItem
                title={job.role}
                subtitle={job.company}
                period={job.period}
                points={job.points}
                accent="primary"
              />
            </div>
          ))}

          <div data-aos="fade-up" data-aos-delay={experience.length * 100}>
            <TimelineItem
              title={education.degree}
              subtitle={education.school}
              period={education.period}
              points={education.points}
              accent="teal"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineItem({ title, subtitle, period, points, accent }) {
  const dot = accent === "primary" ? "bg-primary" : "bg-teal";
  return (
    <div className="relative">
      <span className={`absolute -left-[2.6rem] top-1.5 h-3 w-3 rounded-full ${dot} ring-4 ring-paper-soft`} />
      <p className="font-mono text-xs text-ink-soft">{period}</p>
      <h3 className="mt-1 font-display font-semibold text-lg text-ink">{title}</h3>
      <p className="text-sm text-ink-soft">{subtitle}</p>
      <ul className="mt-3 space-y-2">
        {points.map((point, i) => (
          <li key={i} className="flex gap-2 text-sm text-ink-soft leading-relaxed">
            <span className="mt-2 h-1 w-1 rounded-full bg-ink-soft/50 shrink-0" />
            {point}
          </li>
        ))}
      </ul>
    </div>
  );
}
