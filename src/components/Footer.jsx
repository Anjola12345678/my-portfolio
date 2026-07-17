// import { profile, navLinks } from "../data/portfolio";

// export default function Footer() {
//   return (
//     <footer className="border-t border-line py-10">
//       <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
//         <p className="text-sm text-ink-soft">
//           © {new Date().getFullYear()} {profile.name}. Built with React &amp; Tailwind CSS.
//         </p>
//         <ul className="flex gap-6 text-sm text-ink-soft">
//           {navLinks.slice(0, 4).map((link) => (
//             <li key={link.href}>
//               <a href={link.href} className="hover:text-primary transition-colors">
//                 {link.label}
//               </a>
//             </li>
//           ))}
//         </ul>
//       </div>
//     </footer>
//   );
// }







// import { profile, navLinks } from "../data/portfolio";
// //import { Github, Linkedin, Mail } from "lucide-react";
// import * as LucideIcons from "lucide-react";
// // Map string names to actual components
// // const iconMap = {
// //   Github: Github,
// //   Linkedin: Linkedin,
// //   Mail: Mail,
// // };

// const iconMap = {
//   Github: LucideIcons.Github,
//   Linkedin: LucideIcons.Linkedin,
//   Mail: LucideIcons.Mail,
// };

// export default function Footer() {
//   return (
//     <footer className="border-t border-line py-10 bg-paper">
//       <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        
//         {/* Copyright & Branding */}
//         <p className="text-sm text-ink-soft">
//           © {new Date().getFullYear()} {profile.name}. Built with React &amp; Tailwind.
//         </p>

//         {/* Navigation Links */}
//         <ul className="flex flex-wrap justify-center gap-6 text-sm text-ink-soft">
//           {navLinks.slice(0, 4).map((link) => (
//             <li key={link.href}>
//               <a href={link.href} className="hover:text-primary transition-colors">
//                 {link.label}
//               </a>
//             </li>
//           ))}
//         </ul>

//         {/* Social Icons */}
//         {/* <div className="flex items-center gap-4">
//           {profile.social?.map((s) => {
//             const Icon = iconMap[s.icon];
//             // Skip rendering if the icon isn't found in our map
//             if (!Icon) return null;
            
//             return (
//               <a
//                 key={s.name}
//                 href={s.href}
//                 target="_blank"
//                 rel="noreferrer"
//                 className="text-ink-soft hover:text-primary transition-colors"
//                 aria-label={s.name}
//               >
//                 <Icon size={20} />
//               </a>
//             );
//           })}
//         </div> */}


       
// <div className="flex items-center gap-6">
//   {profile.social && profile.social.map((s) => {
//     // Log the icon name to see what is happening in the console
//     console.log("Attempting to load icon:", s.icon);
    
//     const Icon = LucideIcons[s.icon];
    
//     if (!Icon) {
//       console.warn("Icon not found:", s.icon);
//       return null;
//     }
    
//     return (
//       <a
//         key={s.name}
//         href={s.href}
//         target="_blank"
//         rel="noreferrer"
//         className="text-ink-soft hover:text-primary transition-colors"
//       >
//         <Icon size={20} />
//       </a>
//     );
//   })}
// </div>

//       </div>
//     </footer>
//   );
// }


import { profile, navLinks } from "../data/portfolio";
// Import from the main package, not the sub-folders
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="border-t border-line py-10 bg-paper">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-sm text-ink-soft">
          © {new Date().getFullYear()} {profile.name}. Built with React &amp; Tailwind.
        </p>

        <ul className="flex flex-wrap justify-center gap-6 text-sm text-ink-soft">
          {navLinks.slice(0, 4).map((link) => (
            <li key={link.href}>
              <a href={link.href} className="hover:text-primary transition-colors">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-6">
          <a href={profile.social?.find(s => s.name === "GitHub")?.href} target="_blank" rel="noreferrer" className="text-gray-800 hover:scale-110 transition-transform">
            <FaGithub size={24} />
          </a>
          <a href={profile.social?.find(s => s.name === "LinkedIn")?.href} target="_blank" rel="noreferrer" className="text-blue-700 hover:scale-110 transition-transform">
            <FaLinkedin size={24} />
          </a>
          <a href={profile.social?.find(s => s.name === "Email")?.href} className="text-red-600 hover:scale-110 transition-transform">
            <FaEnvelope size={24} />
          </a>
        </div>
      </div>
    </footer>
  );
}