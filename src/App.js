import React, { useState } from 'react';
import { Github, Linkedin, Mail, Phone, MapPin, Code, Database, Cloud, Award, BookOpen, Briefcase } from 'lucide-react';

export default function Portfolio() { 
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const projects = [
    {
      title: "PlanMyTrip – AI Travel Planning App",
      description: "Android app with AI-driven budget management and personalized travel recommendations",
      tech: ["Kotlin/Java", "Firebase", "Google Places API", "Gemini API", "React"],
      highlights: ["25% improvement in load times", "Real-time destination data", "Collaborative planning"]
    },
    {
      title: "Clinic Management System",
      description: "Complete clinic operations management with appointments and patient records",
      tech: ["Java/Kotlin", "Firebase", "Android Studio"],
      highlights: ["30% reduction in scheduling errors", "Automated reminders", "Patient registration"]
    },
    {
      title: "ERP System",
      description: "Full-featured ERP solution for customer and item management",
      tech: ["PHP", "MySQL", "Bootstrap", "HTML", "CSS", "JavaScript"],
      highlights: ["20% improved data retrieval", "Invoice generation", "Responsive UI"]
    },
    {
      title: "WorkNest – Service Booking App",
      description: "Service booking platform connecting users with local providers",
      tech: ["Java", "Firebase", "Android Studio"],
      highlights: ["35% increased booking efficiency", "Live location integration", "WhatsApp support"]
    }
  ];

  const skills = {
    "Frontend": ["HTML", "CSS", "JavaScript", "TypeScript", "Angular", "React.js", "Bootstrap", "Tailwind CSS"],
    "Backend": ["Node.js", "Java", "Spring Boot", "Express.js"],
    "Database": ["MySQL", "MongoDB", "Firebase"],
    "Tools & Cloud": ["Git", "GitHub", "Postman", "AWS EC2", "Google Cloud", "REST API"]
  };

  const certificates = [
    { name: "Oracle Cloud Infrastructure 2025 - AI Foundations Associate", org: "Oracle University", date: "October 2025" },
    { name: "Basics and Structure of Java Programming", org: "Alison", date: "October 2025" },
    { name: "Database Foundations - Final Exam", org: "Oracle Academy", date: "August 2024" }
  ];

  const scrollToSection = (section) => {
    setActiveSection(section);
    document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-900/95 backdrop-blur-lg z-50 border-b border-blue-500/30 shadow-lg shadow-blue-500/10">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Manoja Somarathna
            </h1>
            <div className="hidden md:flex space-x-8">
              {['home', 'about', 'projects', 'skills', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`capitalize hover:text-blue-400 transition-all font-medium relative group ${
                    activeSection === section ? 'text-blue-400' : ''
                  }`}
                >
                  {section}
                  <span className={`absolute -bottom-1 left-0 h-0.5 bg-blue-400 transition-all ${
                    activeSection === section ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}></span>
                </button>
              ))}
            </div>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-blue-400 hover:text-blue-300"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-2">
              {['home', 'about', 'projects', 'skills', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => {
                    scrollToSection(section);
                    setIsMenuOpen(false);
                  }}
                  className="block w-full text-left px-4 py-2 capitalize hover:bg-slate-800 rounded-lg transition-colors"
                >
                  {section}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-600/5 to-transparent"></div>
        <div className="max-w-6xl mx-auto relative">
          <div className="text-center">
            <div className="inline-block mb-6 relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
              <div className="relative w-40 h-40 rounded-full overflow-hidden border-4 border-blue-500/50 shadow-2xl group-hover:border-blue-400 transition-all">
                <img 
                  src="/profile.jpg.jpeg" 
                  alt="Manoja Somarathna" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <h2 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-cyan-100 bg-clip-text text-transparent">
              Full Stack Developer
            </h2>
            <p className="text-xl md:text-2xl text-blue-300 mb-4 font-light">
              Building innovative web and mobile solutions
            </p>
            <p className="text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              Passionate software engineer specializing in creating elegant, scalable applications 
              with modern technologies. Transforming ideas into reality, one line of code at a time.
            </p>
            <div className="flex justify-center gap-4 mb-10">
              <a href="https://github.com/manojamsomarathna" target="_blank" rel="noopener noreferrer" 
                 className="p-4 bg-slate-800/70 rounded-full hover:bg-blue-600 transition-all transform hover:scale-110 shadow-lg hover:shadow-blue-500/50">
                <Github size={24} />
              </a>
              <a href="https://www.linkedin.com/in/manoja-m-somarathna-8018aa25a/" target="_blank" rel="noopener noreferrer"
                 className="p-4 bg-slate-800/70 rounded-full hover:bg-blue-600 transition-all transform hover:scale-110 shadow-lg hover:shadow-blue-500/50">
                <Linkedin size={24} />
              </a>
              <a href="mailto:manojamsomarathna@gmail.com"
                 className="p-4 bg-slate-800/70 rounded-full hover:bg-blue-600 transition-all transform hover:scale-110 shadow-lg hover:shadow-blue-500/50">
                <Mail size={24} />
              </a>
            </div>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <span className="flex items-center gap-2 bg-slate-800/60 backdrop-blur-sm px-5 py-3 rounded-full border border-blue-500/20 hover:border-blue-500/40 transition-colors">
                <MapPin size={18} className="text-blue-400" /> Colombo, Sri Lanka
              </span>
              <span className="flex items-center gap-2 bg-slate-800/60 backdrop-blur-sm px-5 py-3 rounded-full border border-blue-500/20 hover:border-blue-500/40 transition-colors">
                <Phone size={18} className="text-blue-400" /> +94 742770633
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-slate-800/20 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            About Me
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-slate-800/70 to-slate-800/40 p-8 rounded-2xl border border-blue-500/30 hover:border-blue-500/50 transition-all hover:shadow-xl hover:shadow-blue-500/10 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-blue-500/20 rounded-lg">
                  <BookOpen className="text-blue-400" size={28} />
                </div>
                <h4 className="text-2xl font-semibold">Education</h4>
              </div>
              <div className="space-y-6">
                <div className="relative pl-6 border-l-2 border-blue-500/50">
                  <div className="absolute -left-2 top-0 w-4 h-4 bg-blue-500 rounded-full"></div>
                  <p className="font-semibold text-blue-300 text-lg">BSc (Hons) in Computing</p>
                  <p className="text-sm text-gray-400 mt-1">Software Engineering | NIBM</p>
                  <p className="text-sm text-gray-500 mt-1">March 2023 - March 2027</p>
                </div>
                <div className="relative pl-6 border-l-2 border-blue-500/50">
                  <div className="absolute -left-2 top-0 w-4 h-4 bg-blue-500 rounded-full"></div>
                  <p className="font-semibold text-blue-300 text-lg">HND in Software Engineering</p>
                  <p className="text-sm text-gray-400 mt-1">NIBM</p>
                  <p className="text-sm text-gray-500 mt-1">March 2024 - April 2025</p>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-slate-800/70 to-slate-800/40 p-8 rounded-2xl border border-blue-500/30 hover:border-blue-500/50 transition-all hover:shadow-xl hover:shadow-blue-500/10 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-blue-500/20 rounded-lg">
                  <Award className="text-blue-400" size={28} />
                </div>
                <h4 className="text-2xl font-semibold">Certificates</h4>
              </div>
              <div className="space-y-4">
                {certificates.map((cert, idx) => (
                  <div key={idx} className="border-l-2 border-blue-500/50 pl-4 hover:border-blue-400 transition-colors">
                    <p className="font-semibold text-sm leading-relaxed">{cert.name}</p>
                    <p className="text-xs text-gray-400 mt-1">{cert.org} • {cert.date}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl font-bold mb-4 text-center bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Featured Projects
          </h3>
          <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
            Showcasing my journey in building impactful solutions with cutting-edge technologies
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <div key={idx} className="group bg-gradient-to-br from-slate-800/70 to-slate-800/40 p-8 rounded-2xl border border-blue-500/30 hover:border-blue-500/60 transition-all hover:transform hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-500/20 backdrop-blur-sm">
                <div className="flex items-start justify-between mb-4">
                  <h4 className="text-xl font-bold text-blue-300 group-hover:text-blue-200 transition-colors flex-1">{project.title}</h4>
                  <div className="p-2 bg-blue-500/20 rounded-lg group-hover:bg-blue-500/30 transition-colors">
                    <Briefcase className="text-blue-400 flex-shrink-0" size={24} />
                  </div>
                </div>
                <p className="text-gray-300 mb-5 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="text-xs bg-blue-600/20 px-3 py-1.5 rounded-full border border-blue-500/40 hover:bg-blue-600/30 transition-colors">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="pt-4 border-t border-blue-500/20">
                  <ul className="space-y-2 text-sm text-gray-400">
                    {project.highlights.map((highlight, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="text-blue-400 mt-0.5 font-bold">✓</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 bg-slate-800/20 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Technical Skills
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="bg-gradient-to-br from-slate-800/70 to-slate-800/40 p-8 rounded-2xl border border-blue-500/30 hover:border-blue-500/50 transition-all hover:shadow-xl hover:shadow-blue-500/10 backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-4">
                  {category === "Frontend" && (
                    <div className="p-2 bg-blue-500/20 rounded-lg">
                      <Code className="text-blue-400" size={24} />
                    </div>
                  )}
                  {category === "Backend" && (
                    <div className="p-2 bg-blue-500/20 rounded-lg">
                      <Briefcase className="text-blue-400" size={24} />
                    </div>
                  )}
                  {category === "Database" && (
                    <div className="p-2 bg-blue-500/20 rounded-lg">
                      <Database className="text-blue-400" size={24} />
                    </div>
                  )}
                  {category === "Tools & Cloud" && (
                    <div className="p-2 bg-blue-500/20 rounded-lg">
                      <Cloud className="text-blue-400" size={24} />
                    </div>
                  )}
                  <h4 className="text-xl font-semibold">{category}</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill, idx) => (
                    <span key={idx} className="bg-blue-600/20 px-3 py-1.5 rounded-lg text-sm border border-blue-500/30 hover:bg-blue-600/30 transition-colors">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Let's Connect
          </h3>
          <p className="text-xl text-gray-300 mb-10">
            I'm always interested in hearing about new opportunities and projects.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <a href="mailto:manojamsomarathna@gmail.com" 
               className="flex items-center gap-3 bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-lg transition-all transform hover:scale-105 shadow-lg hover:shadow-blue-500/50">
              <Mail size={20} />
              Email Me
            </a>
            <a href="https://www.linkedin.com/in/manoja-m-somarathna-8018aa25a/" target="_blank" rel="noopener noreferrer"
               className="flex items-center gap-3 bg-slate-800 hover:bg-slate-700 px-8 py-4 rounded-lg transition-all transform hover:scale-105 shadow-lg">
              <Linkedin size={20} />
              LinkedIn
            </a>
            <a href="https://github.com/manojasomarathna" target="_blank" rel="noopener noreferrer"
               className="flex items-center gap-3 bg-slate-800 hover:bg-slate-700 px-8 py-4 rounded-lg transition-all transform hover:scale-105 shadow-lg">
              <Github size={20} />
              GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-slate-900 border-t border-blue-500/20">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          <p>© 2025 Manoja Somarathna. All rights reserved.</p>
          <p className="text-sm mt-2">Built with React & Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
}