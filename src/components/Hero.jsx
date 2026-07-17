// import { useEffect, useState } from "react";
// import { motion } from "framer-motion";
// import { profile, stats } from "../data/portfolio";

// const codeLines = [
//   { indent: 0, text: "const developer = {" },
//   { indent: 1, text: `name: "${profile.name}",` },
//   { indent: 1, text: `role: "${profile.role}",` },
//   { indent: 1, text: "stack: ['React', 'JS', 'Tailwind'],", },
//   { indent: 1, text: "available: true," },
//   { indent: 0, text: "};" },
// ];

// function useTypewriter(lines, speed = 22, lineDelay = 220) {
//   const [rendered, setRendered] = useState([]);
//   const [lineIndex, setLineIndex] = useState(0);
//   const [charIndex, setCharIndex] = useState(0);

//   useEffect(() => {
//     if (lineIndex >= lines.length) return;
//     const current = lines[lineIndex].text;

//     if (charIndex < current.length) {
//       const t = setTimeout(() => setCharIndex((c) => c + 1), speed);
//       return () => clearTimeout(t);
//     }

//     const t = setTimeout(() => {
//       setRendered((r) => [...r, lines[lineIndex]]);
//       setLineIndex((l) => l + 1);
//       setCharIndex(0);
//     }, lineDelay);
//     return () => clearTimeout(t);
//   }, [charIndex, lineIndex, lines, speed, lineDelay]);

//   const inProgress =
//     lineIndex < lines.length
//       ? { indent: lines[lineIndex].indent, text: lines[lineIndex].text.slice(0, charIndex) }
//       : null;

//   return { rendered, inProgress, done: lineIndex >= lines.length };
// }

// const container = {
//   hidden: {},
//   show: {
//     transition: { staggerChildren: 0.12, delayChildren: 0.1 },
//   },
// };

// const item = {
//   hidden: { opacity: 0, y: 16 },
//   show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
// };

// export default function Hero() {
//   const { rendered, inProgress, done } = useTypewriter(codeLines);

//   return (
//     <section id="home" className="relative pt-32 pb-24 overflow-hidden">
//       <div className="absolute inset-0 grid-veil [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,black,transparent)]" />

//       <div className="relative max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
//         <motion.div variants={container} initial="hidden" animate="show">
//           <motion.span
//             variants={item}
//             className="inline-flex items-center gap-2 rounded-full border border-line bg-paper-soft px-4 py-1.5 text-xs font-mono text-ink-soft"
//           >
//             <span className="h-1.5 w-1.5 rounded-full bg-teal animate-pulse" />
//             Open to opportunities
//           </motion.span>

//           <motion.h1
//             variants={item}
//             className="mt-6 font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-ink"
//           >
//             Hi, I'm {profile.name.split(" ")[0]}.
//             <br />
//             <span className="text-gradient">{profile.role}.</span>
//           </motion.h1>

//           <motion.p variants={item} className="mt-6 text-lg text-ink-soft max-w-lg">
//             {profile.tagline}
//           </motion.p>

//           <motion.div variants={item} className="mt-8 flex flex-wrap gap-4">
//             <motion.a
//               whileHover={{ scale: 1.03 }}
//               whileTap={{ scale: 0.97 }}
//               href="#projects"
//               className="inline-flex items-center rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper hover:bg-primary hover:text-white transition-colors"
//             >
//               View my work
//             </motion.a>
//             <motion.a
//               whileHover={{ scale: 1.03 }}
//               whileTap={{ scale: 0.97 }}
//               href="#contact"
//               className="inline-flex items-center rounded-full border border-line px-6 py-3 text-sm font-semibold text-ink hover:border-primary hover:text-primary transition-colors"
//             >
//               Get in touch
//             </motion.a>
//           </motion.div>

//           <motion.dl variants={item} className="mt-12 grid grid-cols-3 gap-6 max-w-md">
//             {stats.map((s) => (
//               <div key={s.label}>
//                 <dt className="sr-only">{s.label}</dt>
//                 <dd className="font-display font-bold text-2xl text-ink">{s.value}</dd>
//                 <dd className="text-xs text-ink-soft mt-1 leading-snug">{s.label}</dd>
//               </div>
//             ))}
//           </motion.dl>
//         </motion.div>

//         <motion.div
//           initial={{ opacity: 0, y: 24, scale: 0.98 }}
//           animate={{ opacity: 1, y: 0, scale: 1 }}
//           transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
//           className="relative"
//         >
//           <div className="absolute -top-6 -right-6 h-40 w-40 rounded-full bg-amber/20 blur-3xl" />
//           <div className="absolute -bottom-6 -left-6 h-40 w-40 rounded-full bg-primary/15 blur-3xl" />

//           <div className="relative rounded-2xl border border-line bg-code-bg shadow-xl overflow-hidden">
//             <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-white/5">
//               <span className="h-3 w-3 rounded-full bg-coral" />
//               <span className="h-3 w-3 rounded-full bg-amber" />
//               <span className="h-3 w-3 rounded-full bg-teal" />
//               <span className="ml-3 font-mono text-xs text-white/40">developer.js</span>
//             </div>
//             <pre className="p-6 font-mono text-sm leading-7 min-h-[220px]">
//               {rendered.map((line, i) => (
//                 <div key={i} style={{ paddingLeft: `${line.indent * 1.25}rem` }}>
//                   <CodeLine text={line.text} />
//                 </div>
//               ))}
//               {inProgress && (
//                 <div style={{ paddingLeft: `${inProgress.indent * 1.25}rem` }}>
//                   <CodeLine text={inProgress.text} />
//                   <span className="inline-block w-2 h-4 bg-teal align-middle animate-pulse ml-0.5" />
//                 </div>
//               )}
//               {done && <span className="inline-block w-2 h-4 bg-teal align-middle animate-pulse" />}
//             </pre>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// }

// function CodeLine({ text }) {
//   const keyword = /^(const|return)\b/;
//   const isKeyword = keyword.test(text.trim());
//   return (
//     <span className={isKeyword ? "text-primary-light" : "text-white/85"}>
//       {text}
//     </span>
//   );
// }




import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { profile, stats } from "../data/portfolio";

const codeLines = [
  { indent: 0, text: "const developer = {" },
  { indent: 1, text: `name: "${profile.name}",` },
  { indent: 1, text: `role: "${profile.role}",` },
  { indent: 1, text: "stack: ['React', 'JS', 'Tailwind'],", },
  { indent: 1, text: "available: true," },
  { indent: 0, text: "};" },
];

function useTypewriter(lines, speed = 22, lineDelay = 220) {
  const [rendered, setRendered] = useState([]);
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    if (lineIndex >= lines.length) return;
    const current = lines[lineIndex].text;

    if (charIndex < current.length) {
      const t = setTimeout(() => setCharIndex((c) => c + 1), speed);
      return () => clearTimeout(t);
    }

    const t = setTimeout(() => {
      setRendered((r) => [...r, lines[lineIndex]]);
      setLineIndex((l) => l + 1);
      setCharIndex(0);
    }, lineDelay);
    return () => clearTimeout(t);
  }, [charIndex, lineIndex, lines, speed, lineDelay]);

  const inProgress =
    lineIndex < lines.length
      ? { indent: lines[lineIndex].indent, text: lines[lineIndex].text.slice(0, charIndex) }
      : null;

  return { rendered, inProgress, done: lineIndex >= lines.length };
}

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function Hero() {
  const { rendered, inProgress, done } = useTypewriter(codeLines);

  return (
    <section id="home" className="relative pt-32 pb-24 overflow-hidden">
      <div className="absolute inset-0 grid-veil [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,black,transparent)]" />

      <div className="relative max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.span
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-paper-soft px-4 py-1.5 text-xs font-mono text-ink-soft"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-teal animate-pulse" />
            Open to opportunities
          </motion.span>

          <motion.h1
            variants={item}
            className="mt-6 font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-ink"
          >
            Hi, I'm {profile.name.split(" ")[0]}.
            <br />
            <span className="text-gradient">{profile.role}.</span>
          </motion.h1>

          <motion.p variants={item} className="mt-6 text-lg text-ink-soft max-w-lg">
            {profile.tagline}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap gap-4">
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="#projects"
              className="inline-flex items-center rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper hover:bg-primary hover:text-white transition-colors"
            >
              View my work
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="#contact"
              className="inline-flex items-center rounded-full border border-line px-6 py-3 text-sm font-semibold text-ink hover:border-primary hover:text-primary transition-colors"
            >
              Get in touch
            </motion.a>
            {/* Added Download CV Button */}
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="/MyResume.pdf"
              download="MyResume.pdf"
              className="inline-flex items-center rounded-full border border-line px-6 py-3 text-sm font-semibold text-ink hover:border-primary hover:text-primary transition-colors"
            >
              Download CV
            </motion.a>
          </motion.div>

          <motion.dl variants={item} className="mt-12 grid grid-cols-3 gap-6 max-w-md">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display font-bold text-2xl text-ink">{s.value}</dd>
                <dd className="text-xs text-ink-soft mt-1 leading-snug">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          className="relative"
        >
          <div className="absolute -top-6 -right-6 h-40 w-40 rounded-full bg-amber/20 blur-3xl" />
          <div className="absolute -bottom-6 -left-6 h-40 w-40 rounded-full bg-primary/15 blur-3xl" />

          <div className="relative rounded-2xl border border-line bg-code-bg shadow-xl overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-white/5">
              <span className="h-3 w-3 rounded-full bg-coral" />
              <span className="h-3 w-3 rounded-full bg-amber" />
              <span className="h-3 w-3 rounded-full bg-teal" />
              <span className="ml-3 font-mono text-xs text-white/40">developer.js</span>
            </div>
            <pre className="p-6 font-mono text-sm leading-7 min-h-[220px]">
              {rendered.map((line, i) => (
                <div key={i} style={{ paddingLeft: `${line.indent * 1.25}rem` }}>
                  <CodeLine text={line.text} />
                </div>
              ))}
              {inProgress && (
                <div style={{ paddingLeft: `${inProgress.indent * 1.25}rem` }}>
                  <CodeLine text={inProgress.text} />
                  <span className="inline-block w-2 h-4 bg-teal align-middle animate-pulse ml-0.5" />
                </div>
              )}
              {done && <span className="inline-block w-2 h-4 bg-teal align-middle animate-pulse" />}
            </pre>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function CodeLine({ text }) {
  const keyword = /^(const|return)\b/;
  const isKeyword = keyword.test(text.trim());
  return (
    <span className={isKeyword ? "text-primary-light" : "text-white/85"}>
      {text}
    </span>
  );
}