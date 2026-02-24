import React, { useState, useEffect } from "react";
import { Github, Linkedin, Mail, Briefcase, User } from "lucide-react";

function App() {
  const [activeSection, setActiveSection] = useState("home");

  const sections = ["home", "about", "publications"];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(sectionId);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;

      for (let section of sections) {
        const el = document.getElementById(section);
        if (el && scrollPos >= el.offsetTop) {
          setActiveSection(section);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* NAVBAR */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Portfolio</h1>

          <div className="flex gap-8">
            {sections.map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className={`capitalize transition-colors duration-200 ${
                  activeSection === section
                    ? "text-blue-600 font-semibold"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                {section}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* HOME */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center px-6 pt-24 scroll-mt-24"
      >
        <div className="max-w-4xl text-center">
          <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full mx-auto mb-6 flex items-center justify-center">
            <User size={64} className="text-white" />
          </div>

          <h1 className="text-6xl font-bold text-gray-900 mb-4">
            Hi, I'm <span className="text-blue-600">Dante Calvo</span>
          </h1>

          <p className="text-2xl text-gray-700 mb-8">
            Student at John F Kennedy High School
          </p>

          <div className="flex gap-4 justify-center">
            <a
              href="https://github.com/devilmaycry671"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-gray-100 hover:bg-gray-200 rounded-lg transition"
            >
              <Github size={24} className="text-gray-700" />
            </a>

            <a
              href="https://www.linkedin.com/in/dante-calvo-a87b9039a/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-gray-100 hover:bg-gray-200 rounded-lg transition"
            >
              <Linkedin size={24} className="text-gray-700" />
            </a>

            <a
              href="mailto:Devilmaycry.671guam@gmail.com"
              className="p-3 bg-gray-100 hover:bg-gray-200 rounded-lg transition"
            >
              <Mail size={24} className="text-gray-700" />
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="min-h-screen flex items-center justify-center px-6 py-20 bg-gray-50 scroll-mt-24"
      >
        <div className="max-w-4xl">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
            About Me
          </h2>

          <div className="bg-white rounded-2xl p-8 border border-gray-200">
            <p className="text-lg text-gray-700 mb-6">
              I'm a passionate developer with a love for creating beautiful,
              functional, and user-friendly applications.
            </p>

            <p className="text-lg text-gray-700 mb-6">
              My journey in tech started with curiosity about how things work on
              the web. Since then, I've been constantly learning and evolving.
            </p>

            <p className="text-lg text-gray-700">
              When I'm not coding, I explore new technologies, contribute to
              open source, or share knowledge through writing and mentoring.
            </p>
          </div>
        </div>
      </section>

      {/* PUBLICATIONS */}
      <section
        id="publications"
        className="min-h-screen flex items-center justify-center px-6 py-20 bg-gray-50 scroll-mt-24"
      >
        <div className="max-w-6xl w-full">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
            Publications
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title:
                  "Chronology as a Consistency Invariant in Composable Information Systems",
                description:
                  "We formalize a minimal setting in which chronology is forced by consistency of distributed information under local composability.",
                pdfUrl: "https://arxiv.org/pdf/2601.03330",
              },
            ].map((publication) => (
              <div
                key={publication.title}
                className="bg-white rounded-2xl p-6 border border-gray-200 hover:border-blue-300 transition hover:shadow-lg"
              >
                <div className="flex items-start gap-3 mb-4">
                  <Briefcase size={24} className="text-blue-600 mt-1" />
                  <h3 className="text-2xl font-semibold text-gray-900">
                    {publication.title}
                  </h3>
                </div>

                <p className="text-gray-700 mb-6">
                  {publication.description}
                </p>

                <a
                  href={publication.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  Read Paper
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-50 border-t border-gray-200 py-8 text-center text-gray-600">
        <p>&copy; {new Date().getFullYear()} Dante Calvo. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
