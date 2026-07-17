import { motion } from "framer-motion";
import { projects } from "../data/portfolio";
import { SectionEyebrow } from "./About";

const accents = ["from-primary/15 to-primary/5", "from-teal/15 to-teal/5", "from-amber/15 to-amber/5"];

export default function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <SectionEyebrow label="04 · Projects" />
        <h2 className="mt-6 font-display font-bold text-3xl sm:text-4xl text-ink max-w-xl" data-aos="fade-up">
          Things I've built
        </h2>
        <p className="mt-4 text-ink-soft max-w-xl" data-aos="fade-up">
          A couple of projects that show how I approach a problem, from data handling to interface design.
        </p>

        <div className="mt-12 grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.a
              key={project.title}
              href={project.url}
              target="_blank"
              rel="noreferrer"
              data-aos="fade-up"
              data-aos-delay={i * 120}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="group rounded-2xl border border-line overflow-hidden hover:shadow-lg transition-shadow"
            >
              {/* <div className={`h-40 bg-gradient-to-br ${accents[i % accents.length]} flex items-center justify-center relative`}>
                <span className="font-display font-bold text-4xl text-ink/10 group-hover:text-ink/20 transition-colors">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-paper border border-line group-hover:bg-ink group-hover:text-paper transition-colors text-sm">
                  ↗
                </span>
              </div> */}
       
<div 
  className="h-40 relative flex items-center justify-center bg-cover bg-center"
  style={{ backgroundImage: `url(${project.image})` }}
>
  {/* Dark Overlay for readability */}
  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors" />

  <span className="font-display font-bold text-4xl text-white/40 group-hover:text-white/60 transition-colors z-10">
    {String(i + 1).padStart(2, "0")}
  </span>
  
  <span className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-paper border border-line group-hover:bg-ink group-hover:text-paper transition-colors text-sm z-10">
    ↗
  </span>
</div>
              <div className="p-6">
                <h3 className="font-display font-semibold text-lg text-ink">{project.title}</h3>
                <p className="mt-2 text-sm text-ink-soft leading-relaxed">{project.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-md bg-paper-soft border border-line px-2.5 py-1 text-xs text-ink-soft">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
