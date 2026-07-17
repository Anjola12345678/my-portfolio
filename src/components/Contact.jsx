// import { useState } from "react";
// import { motion } from "framer-motion";
// import { profile } from "../data/portfolio";
// import { SectionEyebrow } from "./About";

// export default function Contact() {
//   const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

//   const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
//     const subject = encodeURIComponent(form.subject || `Portfolio message from ${form.name}`);
//     window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
//   };

//   return (
//     <section id="contact" className="py-24 bg-paper-soft">
//       <div className="max-w-6xl mx-auto px-6">
//         <SectionEyebrow label="05 · Contact" />
//         <div className="mt-6 grid lg:grid-cols-2 gap-16">
//           <div data-aos="fade-right">
//             <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink">
//               Let's build something together
//             </h2>
//             <p className="mt-4 text-ink-soft max-w-md leading-relaxed">
//               I'm open to new opportunities, collaborations, and interesting problems to solve. Reach out and I'll
//               get back to you as soon as I can.
//             </p>

//             <div className="mt-8 space-y-4">
//               <ContactRow label="Email" value={profile.email} href={`mailto:${profile.email}`} />
//               <ContactRow label="Phone" value={profile.phone} href={`tel:${profile.phone.replace(/\s+/g, "")}`} />
//               <ContactRow label="GitHub" value={profile.github.replace("https://", "")} href={profile.github} />
//               <ContactRow label="Location" value={profile.location} />
//             </div>
//           </div>

//           <form
//             onSubmit={handleSubmit}
//             data-aos="fade-left"
//             data-aos-delay="100"
//             className="rounded-2xl border border-line bg-paper p-8 space-y-5"
//           >
//             <Field label="Your name" id="name" value={form.name} onChange={update("name")} required />
//             <Field label="Your email" id="email" type="email" value={form.email} onChange={update("email")} required />
//             <Field label="Subject" id="subject" value={form.subject} onChange={update("subject")} />
//             <div>
//               <label htmlFor="message" className="text-xs font-medium uppercase tracking-wide text-ink-soft">
//                 Message
//               </label>
//               <textarea
//                 id="message"
//                 rows={4}
//                 required
//                 value={form.message}
//                 onChange={update("message")}
//                 className="mt-2 w-full rounded-lg border border-line bg-paper px-4 py-3 text-sm text-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
//               />
//             </div>
//             <motion.button
//               whileHover={{ scale: 1.02 }}
//               whileTap={{ scale: 0.98 }}
//               type="submit"
//               className="w-full rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-light transition-colors"
//             >
//               Send message
//             </motion.button>
//           </form>
//         </div>
//       </div>
//     </section>
//   );
// }

// function Field({ label, id, type = "text", value, onChange, required }) {
//   return (
//     <div>
//       <label htmlFor={id} className="text-xs font-medium uppercase tracking-wide text-ink-soft">
//         {label}
//       </label>
//       <input
//         id={id}
//         type={type}
//         required={required}
//         value={value}
//         onChange={onChange}
//         className="mt-2 w-full rounded-lg border border-line bg-paper px-4 py-3 text-sm text-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
//       />
//     </div>
//   );
// }

// function ContactRow({ label, value, href }) {
//   const content = (
//     <>
//       <span className="text-xs uppercase tracking-wide text-ink-soft/70 block">{label}</span>
//       <span className="text-ink font-medium">{value}</span>
//     </>
//   );
//   return href ? (
//     <a href={href} className="block hover:text-primary transition-colors">
//       {content}
//     </a>
//   ) : (
//     <div>{content}</div>
//   );
// }








import { motion } from "framer-motion";
import { useForm, ValidationError } from "@formspree/react";
import { profile } from "../data/portfolio";
import { SectionEyebrow } from "./About";

export default function Contact() {
  // Replace 'meeyepbk' with your actual Formspree ID
  const [state, handleSubmit] = useForm("meeyepbk");

  if (state.succeeded) {
    return (
      <section id="contact" className="py-24 bg-paper-soft">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="font-display font-bold text-3xl text-ink">Message received!</h2>
          <p className="mt-4 text-ink-soft">Thanks for reaching out. I'll get back to you soon.</p>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-24 bg-paper-soft">
      <div className="max-w-6xl mx-auto px-6">
        <SectionEyebrow label="05 · Contact" />
        <div className="mt-6 grid lg:grid-cols-2 gap-16">
          <div data-aos="fade-right">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink">
              Let's build something together
            </h2>
            <p className="mt-4 text-ink-soft max-w-md leading-relaxed">
              I'm open to new opportunities, collaborations, and interesting problems to solve. Reach out and I'll get back to you as soon as I can.
            </p>

            <div className="mt-8 space-y-4">
              <ContactRow label="Email" value={profile.email} href={`mailto:${profile.email}`} />
              <ContactRow label="Phone" value={profile.phone} href={`tel:${profile.phone.replace(/\s+/g, "")}`} />
              <ContactRow label="GitHub" value={profile.github.replace("https://", "")} href={profile.github} />
              <ContactRow label="Location" value={profile.location} />
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            data-aos="fade-left"
            data-aos-delay="100"
            className="rounded-2xl border border-line bg-paper p-8 space-y-5"
          >
            <Field label="Your name" id="name" name="name" required />
            <Field label="Your email" id="email" name="email" type="email" required />
            <ValidationError prefix="Email" field="email" errors={state.errors} />
            
            <Field label="Subject" id="subject" name="subject" />
            
            <div>
              <label htmlFor="message" className="text-xs font-medium uppercase tracking-wide text-ink-soft">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                className="mt-2 w-full rounded-lg border border-line bg-paper px-4 py-3 text-sm text-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
              />
              <ValidationError prefix="Message" field="message" errors={state.errors} />
            </div>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={state.submitting}
              className="w-full rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-light transition-colors"
            >
              {state.submitting ? "Sending..." : "Send message"}
            </motion.button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, id, name, type = "text", required }) {
  return (
    <div>
      <label htmlFor={id} className="text-xs font-medium uppercase tracking-wide text-ink-soft">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        className="mt-2 w-full rounded-lg border border-line bg-paper px-4 py-3 text-sm text-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
      />
    </div>
  );
}

function ContactRow({ label, value, href }) {
  const content = (
    <>
      <span className="text-xs uppercase tracking-wide text-ink-soft/70 block">{label}</span>
      <span className="text-ink font-medium">{value}</span>
    </>
  );
  return href ? (
    <a href={href} className="block hover:text-primary transition-colors">
      {content}
    </a>
  ) : (
    <div>{content}</div>
  );
}