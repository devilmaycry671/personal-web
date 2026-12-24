import React, { useEffect, useState } from "react";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import HeroPhoto from "../components/HeroPhoto";

const navItems = [
  { id: "about", label: "about" },
  { id: "projects", label: "projects" },
  { id: "career", label: "career" },
  { id: "awards", label: "awards" },
  { id: "publications", label: "publications" },
  { id: "contact", label: "contact" },
];

const projects = [
  {
    code: "PX-01",
    title: "Kikai Theorem Lab",
    year: "2026",
    description:
      "A concept workspace for testing machine learning ideas against mathematical structures, with experiments around proof intuition, optimization, and model behavior.",
  },
  {
    code: "PX-02",
    title: "Nagano Model Notes",
    year: "2025",
    description:
      "A research notebook interface for collecting thoughts on artificial intelligence, philosophy, and the kinds of models that can create visible change in the world.",
  },
  {
    code: "PX-03",
    title: "Deep Learning Dojo",
    year: "2025",
    description:
      "An experimental training dashboard for small neural networks, visualizing how layers, loss, and iteration evolve during repeated study and tinkering.",
  },
  {
    code: "PX-04",
    title: "Legacy Films",
    year: "2026",
    href: "https://legacyfilms671.com/",
    description:
      "A portfolio website for Guam filmmaker and photographer Kevin Milan, with image-led galleries for his films and stills.",
  },
];

const career = [
  {
    period: "2025-NOW",
    role: "Sophomore Research Explorer",
    place: "John F. Kennedy High School / Guam",
    note: "Developing an early body of work around artificial intelligence, machine learning, and mathematics through self-directed study and digital experiments.",
  },
  {
    period: "2024-2025",
    role: "Independent Tinkerer",
    place: "Personal Study",
    note: "Spending time with theorems, philosophical questions, and technical models to understand how abstract ideas can become useful systems.",
  },
];

const awards = [
  {
    title: "Guam Math Olympiad Gold Medalist",
    issuer: "University of Guam",
    date: "Mar 2026",
  },
  {
    title: "2nd Place in Best Commercial",
    issuer: "Junior Achievement",
    date: "Feb 2026",
  },
  {
    title: "2nd Place in Company of the Year",
    issuer: "Junior Achievement",
    date: "Feb 2026",
  },
  {
    title: "2nd Place in Product of the Year",
    issuer: "Junior Achievement",
    date: "Feb 2026",
  },
  {
    title: "3rd Place in Best Sustainable Product",
    issuer: "Guam Green Growth",
    date: "Feb 2026",
  },
  {
    title: "3rd Place in Operations Management",
    issuer: "Junior Achievement",
    date: "Feb 2026",
  },
  {
    title: "3rd Place in Best Show",
    issuer: "Junior Achievement",
    date: "Feb 2026",
  },
];

const publications = [
  {
    title: "Chronology as a Consistency Invariant in Composable Information Systems",
    type: "PAPER",
    href: "https://arxiv.org/pdf/2601.03330",
  },
  {
    title: "Working Notes on Editorial Web Interfaces",
    type: "ESSAY",
    href: "#",
  },
];

const contacts = [
  {
    label: "GitHub",
    value: "devilmaycry671",
    href: "https://github.com/devilmaycry671",
    icon: Github,
  },
  {
    label: "LinkedIn",
    value: "dante-calvo",
    href: "https://www.linkedin.com/in/dante-calvo-a87b9039a/",
    icon: Linkedin,
  },
  {
    label: "Email",
    value: "devilmaycry.671guam@gmail.com",
    href: "mailto:devilmaycry.671guam@gmail.com",
    icon: Mail,
  },
];

function App() {
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleEntry) {
          setActiveSection(visibleEntry.target.id);
        }
      },
      {
        rootMargin: "-25% 0px -45% 0px",
        threshold: [0.25, 0.45, 0.7],
      },
    );

    navItems.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div className="industrial-site min-h-screen bg-black text-white">
      <div className="industrial-frame mx-auto min-h-screen w-full max-w-[1600px] px-2 py-2 md:px-3 md:py-3">
        <div className="industrial-shell relative overflow-hidden border border-white/65 bg-black">
          <div className="pointer-events-none absolute inset-0 opacity-90">
            <div className="industrial-grid absolute inset-0" />
            <div className="industrial-scanlines absolute inset-0" />
            <div className="industrial-noise absolute inset-0" />
          </div>

          <header className="relative z-10 border-b border-white/65">
            <div className="flex items-center justify-between gap-3 px-3 py-2 text-[10px] uppercase tracking-[0.35em] text-white/80 md:px-5">
              <div className="truncate">https://dante.systems/portfolio</div>
              <div className="flex items-center gap-2 text-white/60">
                <span className="inline-block h-2 w-2 rounded-full border border-white/70" />
                <span className="inline-block h-2 w-2 rounded-full border border-white/70" />
                <span className="inline-block h-2 w-2 rounded-full border border-white/70" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-px border-t border-white/65 bg-white/65 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
              <div className="bg-black px-3 py-2 text-[11px] uppercase tracking-[0.28em] text-white/80 md:px-5">
                Portfolio 作品集
              </div>
              <div className="bg-black px-3 py-2 text-[11px] uppercase tracking-[0.28em] text-white/80 md:px-5">
                Math at John F. Kennedy High School
              </div>
              <div className="bg-black px-3 py-2 text-[11px] uppercase tracking-[0.28em] text-white/80 md:px-5">
                ML Researcher
              </div>
              <div className="bg-black px-3 py-2 text-[11px] uppercase tracking-[0.28em] text-white/80 md:px-5">
                Archive [00]
              </div>
            </div>

            <nav className="grid grid-cols-2 gap-px border-t border-white/65 bg-white/65 sm:grid-cols-3 lg:grid-cols-6">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`bg-black px-3 py-3 text-left text-[10px] uppercase tracking-[0.35em] transition-colors md:px-5 ${
                    activeSection === item.id
                      ? "text-white"
                      : "text-white/55 hover:text-white/85"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </header>

          <main className="relative z-10">
            <section
              id="about"
              className="grid gap-px border-b border-white/65 bg-white/65 xl:grid-cols-[1.12fr_0.88fr]"
            >
              <div className="bg-black p-4 md:p-6 xl:p-8">
                <div className="mb-5 text-[11px] uppercase tracking-[0.35em] text-white/45">
                  Subject 01 / About
                </div>

                <div className="mb-6 leading-[0.86] text-white">
                  <div className="text-[clamp(3.7rem,11vw,8.6rem)] font-light lowercase tracking-[-0.08em]">
                    /about
                  </div>
                  <div className="mt-1 text-[clamp(2.9rem,7.4vw,6.6rem)] font-semibold uppercase tracking-[-0.08em]">
                    Dante
                  </div>
                </div>

                <div className="grid gap-5 xl:grid-cols-[1fr_0.78fr]">
                  <div className="space-y-5 text-[15px] leading-[1.55] text-white/78">
                    <p>
                      Dante Calvo is a sophomore at John F. Kennedy High School on
                      Guam with a deep interest in artificial intelligence,
                      machine learning, and mathematics. His work begins with
                      curiosity and turns into systems, notes, and experiments
                      that try to make difficult ideas feel concrete.
                    </p>
                    <p>
                      He enjoys tinkering with theorems, philosophies, and
                      models that might create real change in the world. That
                      means moving between abstract thought and practical
                      construction, from mathematical intuition to interface
                      design to computational experimentation.
                    </p>
                    <p>
                      This portfolio presents that mindset as an evolving
                      archive: disciplined, exploratory, and shaped by both
                      technical ambition and personal identity, including roots
                      in Nagano, Japan.
                    </p>
                  </div>

                  <div className="space-y-5 text-[13px] leading-[1.6] text-white/63">
                    <p>
                      長野にルーツを持ち、数学と機械学習、そして人工知能への関心を軸に、
                      自分だけの研究記録と作品群を少しずつ積み上げている。
                    </p>
                    <p>
                      これは単なる自己紹介ではなく、思考、試作、探究心を収めた個人アーカイブである。
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-black p-4 md:p-6 xl:p-8">
                <HeroPhoto />
              </div>
            </section>

            <section className="grid gap-px border-b border-white/65 bg-white/65 lg:grid-cols-[0.54fr_0.46fr]">
              <div className="bg-black p-4 md:p-6">
                <div className="grid gap-px bg-white/65 sm:grid-cols-[0.72fr_1.28fr]">
                  <div className="bg-black p-4">
                    <div className="mb-8 text-[10px] uppercase tracking-[0.35em] text-white/40">
                      Founder / ID
                    </div>
                    <div className="industrial-display text-[clamp(2rem,4.4vw,4rem)] uppercase leading-none text-white">
                      Dante
                      <br />
                      Calvo
                    </div>
                  </div>
                  <section
                    id="contact"
                    className="bg-black p-4"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="text-[10px] uppercase tracking-[0.35em] text-white/40">
                          Contact / 聯絡
                        </div>
                        <h2 className="mt-4 text-4xl font-light tracking-[-0.06em] text-white md:text-5xl">
                          Contact
                        </h2>
                      </div>
                      <ArrowUpRight className="mt-1 h-8 w-8 text-white/75" />
                    </div>

                    <div className="mt-8 space-y-4">
                      {contacts.map(({ label, value, href, icon: Icon }) => (
                        <a
                          key={label}
                          href={href}
                          target={href.startsWith("http") ? "_blank" : undefined}
                          rel={
                            href.startsWith("http")
                              ? "noopener noreferrer"
                              : undefined
                          }
                          className="flex items-center justify-between gap-4 border-t border-white/20 pt-4 text-white/78 transition hover:text-white"
                        >
                          <div>
                            <div className="text-[10px] uppercase tracking-[0.3em] text-white/40">
                              {label}
                            </div>
                            <div className="mt-1 break-all text-sm md:text-base">
                              {value}
                            </div>
                          </div>
                          <Icon className="h-4 w-4 shrink-0" />
                        </a>
                      ))}
                    </div>
                  </section>
                </div>
              </div>

              <div className="grid gap-px bg-white/65 sm:grid-cols-2">
                <div className="bg-black p-4 md:p-6">
                  <div className="text-[10px] uppercase tracking-[0.35em] text-white/40">
                    Date / Build
                  </div>
                  <div className="mt-5 grid grid-cols-2 gap-4 text-white/80">
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.28em] text-white/40">
                        Date
                      </div>
                      <div className="mt-2 text-2xl tracking-[-0.05em]">
                        04/2026
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.28em] text-white/40">
                        Status
                      </div>
                      <div className="mt-2 text-2xl tracking-[-0.05em]">
                        LIVE
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-black p-4 md:p-6">
                  <div className="text-[10px] uppercase tracking-[0.35em] text-white/40">
                    Role / Focus
                  </div>
                  <div className="mt-5 space-y-3 text-sm uppercase tracking-[0.24em] text-white/75">
                    <div>Deep Learning</div>
                    <div>AI</div>
                    <div>Mathematics</div>
                  </div>
                </div>
              </div>
            </section>

            <section className="grid gap-px border-b border-white/65 bg-white/65 xl:grid-cols-[1.15fr_0.85fr]">
              <section id="projects" className="bg-black p-4 md:p-6 xl:p-8">
                <div className="mb-5 flex items-end justify-between gap-4">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.35em] text-white/40">
                      Work / Selected Projects
                    </div>
                    <h2 className="mt-3 text-[clamp(2.6rem,5vw,4.9rem)] font-light tracking-[-0.07em] text-white">
                      /projects
                    </h2>
                  </div>
                  <div className="hidden text-[11px] uppercase tracking-[0.28em] text-white/35 md:block">
                    {String(projects.length).padStart(2, "0")} entries
                  </div>
                </div>

                <div className="grid gap-px bg-white/65">
                  {projects.map((project) => (
                    <article
                      key={project.code}
                      className="grid gap-px bg-white/65 md:grid-cols-[120px_1fr_90px]"
                    >
                      <div className="bg-black p-4 text-[11px] uppercase tracking-[0.3em] text-white/40">
                        {project.code}
                      </div>
                      <div className="bg-black p-4">
                        <h3 className="text-2xl font-medium tracking-[-0.05em] text-white">
                          {project.href ? (
                            <a
                              href={project.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 underline decoration-white/40 underline-offset-4 transition hover:decoration-white"
                            >
                              {project.title}
                              <ArrowUpRight className="h-5 w-5 shrink-0" />
                            </a>
                          ) : (
                            project.title
                          )}
                        </h3>
                        <p className="mt-3 max-w-2xl text-sm leading-[1.7] text-white/68">
                          {project.description}
                        </p>
                      </div>
                      <div className="bg-black p-4 text-[11px] uppercase tracking-[0.3em] text-white/55 md:text-right">
                        {project.year}
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              <section id="career" className="bg-black p-4 md:p-6 xl:p-8">
                <div className="text-[10px] uppercase tracking-[0.35em] text-white/40">
                  Experience / Career
                </div>
                <h2 className="mt-3 text-[clamp(2.4rem,4.5vw,4rem)] font-light tracking-[-0.07em] text-white">
                  /career
                </h2>

                <div className="mt-8 space-y-6">
                  {career.map((entry) => (
                    <article
                      key={entry.period}
                      className="border-t border-white/20 pt-4"
                    >
                      <div className="text-[11px] uppercase tracking-[0.3em] text-white/38">
                        {entry.period}
                      </div>
                      <h3 className="mt-3 text-2xl tracking-[-0.05em] text-white">
                        {entry.role}
                      </h3>
                      <div className="mt-1 text-sm uppercase tracking-[0.28em] text-white/45">
                        {entry.place}
                      </div>
                      <p className="mt-3 text-sm leading-[1.7] text-white/68">
                        {entry.note}
                      </p>
                    </article>
                  ))}
                </div>
              </section>
            </section>

            <section className="grid gap-px border-b border-white/65 bg-white/65 xl:grid-cols-[0.8fr_1.2fr]">
              <section id="awards" className="bg-black p-4 md:p-6 xl:p-8">
                <div className="text-[10px] uppercase tracking-[0.35em] text-white/40">
                  Recognition / Awards
                </div>
                <h2 className="mt-3 text-[clamp(2.3rem,4.2vw,3.8rem)] font-light tracking-[-0.07em] text-white">
                  /awards
                </h2>

                <div className="mt-8 grid gap-px bg-white/65">
                  {awards.map((award, index) => (
                    <div
                      key={award.title}
                      className="grid gap-px bg-white/65 sm:grid-cols-[70px_1fr]"
                    >
                      <div className="bg-black p-4 text-[11px] uppercase tracking-[0.3em] text-white/38">
                        0{index + 1}
                      </div>
                      <div className="bg-black p-4 text-sm leading-[1.7] text-white/72">
                        <div className="text-base text-white">{award.title}</div>
                        <div className="mt-1 text-white/55">
                          {award.issuer} / {award.date}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section
                id="publications"
                className="bg-black p-4 md:p-6 xl:p-8"
              >
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.35em] text-white/40">
                      Writing / Publications
                    </div>
                    <h2 className="mt-3 text-[clamp(2.2rem,4.4vw,4rem)] font-light tracking-[-0.07em] text-white">
                      /publications
                    </h2>
                  </div>
                  <div className="hidden text-[11px] uppercase tracking-[0.28em] text-white/35 md:block">
                    archived texts
                  </div>
                </div>

                <div className="mt-8 grid gap-px bg-white/65">
                  {publications.map((publication) => (
                    <a
                      key={publication.title}
                      href={publication.href}
                      target={publication.href.startsWith("http") ? "_blank" : undefined}
                      rel={
                        publication.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="grid gap-px bg-white/65 transition-colors hover:text-white sm:grid-cols-[90px_1fr_40px]"
                    >
                      <div className="bg-black p-4 text-[11px] uppercase tracking-[0.3em] text-white/38">
                        {publication.type}
                      </div>
                      <div className="bg-black p-4 text-lg leading-snug tracking-[-0.03em] text-white/86">
                        {publication.title}
                      </div>
                      <div className="bg-black p-4 text-right text-white/45">
                        <ArrowUpRight className="ml-auto h-4 w-4" />
                      </div>
                    </a>
                  ))}
                </div>
              </section>
            </section>
          </main>

          <footer className="relative z-10 grid gap-px bg-white/65 text-[10px] uppercase tracking-[0.28em] text-white/52 md:grid-cols-[1.1fr_1fr_1fr_1.2fr]">
            <div className="bg-black px-4 py-3">Dante Calvo / Personal Web</div>
            <div className="bg-black px-4 py-3">Guam / Remote / Online</div>
            <div className="bg-black px-4 py-3">Edition 01 / 2026</div>
            <div className="bg-black px-4 py-3">
              Built for projects, writing, awards, contact
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}

export default App;
