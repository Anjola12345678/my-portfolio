// import { useEffect, useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { navLinks, profile } from "../data/portfolio";
// import ThemeToggle from "./ThemeToggle";

// export default function Navbar({ theme, toggleTheme }) {
//   const [scrolled, setScrolled] = useState(false);
//   const [open, setOpen] = useState(false);

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 12);
//     window.addEventListener("scroll", onScroll);
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   const initials = profile.name
//     .split(" ")
//     .map((n) => n[0])
//     .join("");

//   return (
//     <header
//       className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
//         scrolled ? "bg-paper/90 backdrop-blur-md border-b border-line shadow-sm" : "bg-transparent border-b border-transparent"
//       }`}
//     >
//       <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
//         <a href="#home" className="flex items-center gap-2 font-display font-bold text-ink">
//           <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-ink text-paper text-sm">
//             {initials}
//           </span>
//           <span className="hidden sm:inline">{profile.name}</span>
//         </a>

//         <ul className="hidden md:flex items-center gap-8 font-medium text-sm text-ink-soft">
//           {navLinks.map((link) => (
//             <li key={link.href}>
//               <a href={link.href} className="hover:text-primary transition-colors">
//                 {link.label}
//               </a>
//             </li>
//           ))}
//         </ul>

//         <div className="hidden md:flex items-center gap-3">
//           <ThemeToggle theme={theme} onToggle={toggleTheme} />
//           <a
//             href="#contact"
//             className="inline-flex items-center rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white hover:bg-primary-light transition-colors"
//           >
//             Let's talk
//           </a>
//         </div>

//         <div className="flex items-center gap-2 md:hidden">
//           <ThemeToggle theme={theme} onToggle={toggleTheme} />
//           <button
//             onClick={() => setOpen(!open)}
//             className="flex h-10 w-10 items-center justify-center rounded-lg border border-line"
//             aria-label="Toggle menu"
//           >
//             <span className="sr-only">Menu</span>
//             <div className="flex flex-col gap-1.5">
//               <span className={`block h-0.5 w-5 bg-ink transition-transform ${open ? "rotate-45 translate-y-2" : ""}`} />
//               <span className={`block h-0.5 w-5 bg-ink transition-opacity ${open ? "opacity-0" : ""}`} />
//               <span className={`block h-0.5 w-5 bg-ink transition-transform ${open ? "-rotate-45 -translate-y-2" : ""}`} />
//             </div>
//           </button>
//         </div>
//       </nav>

//       <AnimatePresence>
//         {open && (
//           <motion.div
//             initial={{ height: 0, opacity: 0 }}
//             animate={{ height: "auto", opacity: 1 }}
//             exit={{ height: 0, opacity: 0 }}
//             transition={{ duration: 0.25, ease: "easeInOut" }}
//             className="md:hidden bg-paper border-t border-line overflow-hidden"
//           >
//             <ul className="flex flex-col gap-4 font-medium text-ink-soft px-6 py-4">
//               {navLinks.map((link) => (
//                 <li key={link.href}>
//                   <a href={link.href} onClick={() => setOpen(false)} className="block hover:text-primary">
//                     {link.label}
//                   </a>
//                 </li>
//               ))}
//             </ul>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </header>
//   );
// }




import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks, profile } from "../data/portfolio";
import ThemeToggle from "./ThemeToggle";

export default function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const initials = profile.name
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-paper/90 backdrop-blur-md border-b border-line shadow-sm" : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <a href="#home" className="flex items-center gap-2 font-display font-bold text-ink">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-ink text-paper text-sm">
            {initials}
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>

        <ul className="hidden md:flex items-center gap-8 font-medium text-sm text-ink-soft">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="hover:text-primary transition-colors">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Updated Desktop Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
          <a
            href="/MyResume.pdf"
            download="Michael_Akintunde_Resume.pdf"
            className="inline-flex items-center rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white hover:bg-primary-light transition-colors"
          >
            Download CV
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
          <button
            onClick={() => setOpen(!open)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-line"
            aria-label="Toggle menu"
          >
            <span className="sr-only">Menu</span>
            <div className="flex flex-col gap-1.5">
              <span className={`block h-0.5 w-5 bg-ink transition-transform ${open ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block h-0.5 w-5 bg-ink transition-opacity ${open ? "opacity-0" : ""}`} />
              <span className={`block h-0.5 w-5 bg-ink transition-transform ${open ? "-rotate-45 -translate-y-2" : ""}`} />
            </div>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden bg-paper border-t border-line overflow-hidden"
          >
            <ul className="flex flex-col gap-4 font-medium text-ink-soft px-6 py-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} onClick={() => setOpen(false)} className="block hover:text-primary">
                    {link.label}
                  </a>
                </li>
              ))}
              {/* Added Download CV to Mobile Menu */}
              <li>
                <a
                  href="/MyResume.pdf"
                  download="Michael_Akintunde_Resume.pdf"
                  onClick={() => setOpen(false)}
                  className="block font-semibold text-primary hover:text-primary-light"
                >
                  Download CV
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}