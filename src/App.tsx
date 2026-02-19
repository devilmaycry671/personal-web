import { useState } from 'react';
import { Github, Linkedin, Mail, Briefcase, User } from 'lucide-react';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">Portfolio</h1>
            <div className="flex gap-8">
              {['home', 'about', 'publications'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`capitalize transition-colors duration-200 ${
                    activeSection === section
                      ? 'text-blue-600 font-semibold'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {section}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="max-w-4xl text-center">
          <div className="mb-8">
            <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full mx-auto mb-6 flex items-center justify-center">
              <User size={64} className="text-white" />
            </div>
          </div>
          <h1 className="text-6xl font-bold text-gray-900 mb-4">
            Hi, I'm <span className="text-blue-600">Dante Calvo</span>
          </h1>
          <p className="text-2xl text-gray-700 mb-8">Student at John F Kennedy High School</p>
          <div className="flex gap-4 justify-center">
            <a
              href="https://github.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors duration-200"
            >
              <Github size={24} className="text-gray-700" />
            </a>
            <a
              href="https://linkedin.com/in/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors duration-200"
            >
              <Linkedin size={24} className="text-gray-700" />
            </a>
            <a
              href="mailto:your.email@example.com"
              className="p-3 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors duration-200"
            >
              <Mail size={24} className="text-gray-700" />
            </a>
          </div>
        </div>
      </section>

      <section id="about" className="min-h-screen flex items-center justify-center px-6 py-20 bg-gray-50">
        <div className="max-w-4xl">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">About Me</h2>
          <div className="bg-white rounded-2xl p-8 border border-gray-200">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              I'm a passionate developer with a love for creating beautiful, functional, and user-friendly applications.
              With several years of experience in web development, I've worked on projects ranging from small business
              websites to large-scale enterprise applications.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              My journey in tech started with a curiosity about how things work on the web. Since then, I've been
              constantly learning and evolving, staying up-to-date with the latest technologies and best practices.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              When I'm not coding, you can find me exploring new technologies, contributing to open source projects,
              or sharing my knowledge through blog posts and mentoring.
            </p>
          </div>
        </div>
      </section>


      <section id="publications" className="min-h-screen flex items-center justify-center px-6 py-20 bg-gray-50">
        <div className="max-w-6xl w-full">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Publications</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Chronology as a Consistency Invariant in Composable Information Systems',
                description: 'We formalize a minimal setting in which a chronology is forced by consistency of distributed information under local composability. We define operational influence relations on events and prove that strong influence is acyclic under global satisfiability.',
                pdfUrl: 'https://arxiv.org/pdf/2601.03330',
              },
            ].map((publication) => (
              <div key={publication.title} className="bg-white rounded-2xl p-6 border border-gray-200 hover:border-blue-300 transition-all duration-300 hover:shadow-lg">
                <div className="flex items-start gap-3 mb-4">
                  <Briefcase size={24} className="text-blue-600 mt-1" />
                  <h3 className="text-2xl font-semibold text-gray-900">{publication.title}</h3>
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed">{publication.description}</p>
                <a
                  href={publication.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
                >
                  Read Paper
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>


      <footer className="bg-gray-50 border-t border-gray-200 py-8">
        <div className="max-w-6xl mx-auto px-6 text-center text-gray-600">
          <p>&copy; 2024 Dante Calvo. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
