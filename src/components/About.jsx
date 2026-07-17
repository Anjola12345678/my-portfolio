import { profile, languages } from "../data/portfolio";

export default function About() {
  return (
    <section id="about" className="py-24 bg-paper-soft">
      <div className="max-w-6xl mx-auto px-6">
        <SectionEyebrow label="01 · About" />
        <div className="mt-6 grid lg:grid-cols-[1.3fr_1fr] gap-12">
          <div data-aos="fade-right">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink">
              Who I am
            </h2>
            <p className="mt-6 text-ink-soft leading-relaxed text-lg">{profile.bio}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              {["Detail-oriented", "Collaborative", "Curious learner", "Reliable"].map((trait) => (
                <span
                  key={trait}
                  className="rounded-full border border-line bg-paper px-4 py-1.5 text-sm text-ink-soft"
                >
                  {trait}
                </span>
              ))}
            </div>
          </div>

          {/* <div data-aos="fade-left" data-aos-delay="100" className="rounded-2xl border border-line bg-paper p-8">
            <h3 className="font-display font-semibold text-ink">Quick facts</h3>
            <ul className="mt-4 space-y-4 text-sm">
              <Fact label="Location" value={profile.location} />
              <Fact label="Email" value={profile.email} />
              <Fact label="Phone" value={profile.phone} />
            </ul>

            <h3 className="font-display font-semibold text-ink mt-6">Languages</h3>
            <ul className="mt-3 space-y-2">
              {languages.map((l) => (
                <li key={l.name} className="flex items-baseline justify-between text-sm">
                  <span className="text-ink font-medium">{l.name}</span>
                  <span className="text-ink-soft">{l.level}</span>
                </li>
              ))}
            </ul>
          </div> */}
          <div data-aos="fade-left" data-aos-delay="100" className="rounded-2xl border border-line bg-paper p-8">
  <h3 className="font-display font-semibold text-ink">Professional Profile</h3>
  <ul className="mt-4 space-y-4 text-sm">
    <Fact label="Availability" value={profile.availability} />
    <Fact label="Location" value={profile.location} />
    <Fact label="Email" value={profile.email} />
    <Fact label="Phone" value={profile.phone} />
  </ul>

  <h3 className="font-display font-semibold text-ink mt-6">Languages</h3>
  <ul className="mt-3 space-y-2">
    {languages.map((l) => (
      <li key={l.name} className="flex items-baseline justify-between text-sm">
        <span className="text-ink font-medium">{l.name}</span>
        <span className="text-ink-soft">{l.level}</span>
      </li>
    ))}
  </ul>
</div>
        </div>
      </div>
    </section>
  );
}

function Fact({ label, value }) {
  return (
    <li className="flex flex-col gap-0.5">
      <span className="text-xs uppercase tracking-wide text-ink-soft/70">{label}</span>
      <span className="text-ink font-medium break-words">{value}</span>
    </li>
  );
}

export function SectionEyebrow({ label }) {
  return (
    <span className="inline-flex items-center gap-2 font-mono text-xs text-primary">
      <span className="h-px w-6 bg-primary" />
      {label}
    </span>
  );
}
