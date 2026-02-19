import { useState } from 'react';
import { Github, Linkedin, Mail, Code2, Briefcase, User, Send } from 'lucide-react';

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
              {['home', 'about', 'skills', 'projects', 'contact'].map((section) => (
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
            Hi, I'm <span className="text-blue-600">Your Name</span>
          </h1>
          <p className="text-2xl text-gray-700 mb-8">Full Stack Developer & Creative Problem Solver</p>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-12">
            I build exceptional digital experiences that make people's lives easier.
            Passionate about clean code, elegant design, and innovative solutions.
          </p>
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

      <section id="skills" className="min-h-screen flex items-center justify-center px-6 py-20">
        <div className="max-w-6xl w-full">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Skills & Technologies</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { category: 'Frontend', skills: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js', 'Vue.js'] },
              { category: 'Backend', skills: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Supabase'] },
              { category: 'Tools & Others', skills: ['Git', 'Docker', 'AWS', 'CI/CD', 'REST APIs'] },
            ].map((group) => (
              <div key={group.category} className="bg-white rounded-2xl p-6 border border-gray-200 hover:border-blue-300 transition-colors duration-300">
                <h3 className="text-xl font-semibold text-blue-600 mb-4 flex items-center gap-2">
                  <Code2 size={24} />
                  {group.category}
                </h3>
                <ul className="space-y-2">
                  {group.skills.map((skill) => (
                    <li key={skill} className="text-gray-700 flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="min-h-screen flex items-center justify-center px-6 py-20 bg-gray-50">
        <div className="max-w-6xl w-full">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Featured Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'E-Commerce Platform',
                description: 'A full-featured online shopping platform with payment integration, inventory management, and real-time updates.',
                tech: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
              },
              {
                title: 'Task Management App',
                description: 'Collaborative task management tool with real-time synchronization, team features, and analytics dashboard.',
                tech: ['TypeScript', 'Supabase', 'Tailwind CSS'],
              },
              {
                title: 'Portfolio Website Builder',
                description: 'Drag-and-drop website builder that helps creators build beautiful portfolio websites without coding.',
                tech: ['Next.js', 'MongoDB', 'AWS S3'],
              },
              {
                title: 'Weather Forecast App',
                description: 'Real-time weather application with location-based forecasts, interactive maps, and weather alerts.',
                tech: ['React', 'OpenWeather API', 'Chart.js'],
              },
            ].map((project) => (
              <div key={project.title} className="bg-white rounded-2xl p-6 border border-gray-200 hover:border-blue-300 transition-all duration-300 hover:shadow-lg">
                <div className="flex items-start gap-3 mb-4">
                  <Briefcase size={24} className="text-blue-600 mt-1" />
                  <h3 className="text-2xl font-semibold text-gray-900">{project.title}</h3>
                </div>
                <p className="text-gray-700 mb-4 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="min-h-screen flex items-center justify-center px-6 py-20">
        <div className="max-w-2xl w-full">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Get In Touch</h2>
          <div className="bg-white rounded-2xl p-8 border border-gray-200">
            <p className="text-lg text-gray-700 mb-8 text-center">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            </p>
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-gray-700 mb-2">Name</label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:border-blue-500 transition-colors duration-200"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:border-blue-500 transition-colors duration-200"
                  placeholder="your.email@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-gray-700 mb-2">Message</label>
                <textarea
                  id="message"
                  rows={5}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:border-blue-500 transition-colors duration-200 resize-none"
                  placeholder="Your message..."
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition-all duration-200 flex items-center justify-center gap-2"
              >
                <Send size={20} />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      <footer className="bg-gray-50 border-t border-gray-200 py-8">
        <div className="max-w-6xl mx-auto px-6 text-center text-gray-600">
          <p>&copy; 2024 Your Name. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
