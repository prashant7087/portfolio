"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  Github, Linkedin, Mail, ExternalLink, Code2,
  Download, Terminal, Zap, Clock, Layers, MapPin, Send
} from "lucide-react";
// Tech Icons
import { FaPython, FaReact, FaNodeJs, FaJava, FaDocker, FaHtml5, FaCss3Alt, FaGitAlt, FaAws } from "react-icons/fa";
import {
  SiTypescript, SiNextdotjs, SiOpencv, SiTailwindcss,
  SiMongodb, SiPostgresql, SiFigma, SiJavascript
} from "react-icons/si";

// --- Configuration ---
const personalInfo = {
  name: "Prashant Gupta",
  role: "Full Stack Developer",
  bio: "Hello! I'm Prashant, a passionate full-stack developer with a love for creating innovative digital experiences. I specialize in building modern web applications that combine beautiful design with powerful functionality.",
  email: "prashant7087@gmail.com",
  location: "Chandigarh, India",
  socials: {
    github: "https://github.com/prashant7087",
    linkedin: "https://www.linkedin.com/in/prashant-gupta-285908236/",
    resume: "/prashant_cv.pdf"
  },
};

const stats = [
  { label: "Projects Completed", value: "15+", icon: <Layers size={24} /> },
  { label: "Technologies Mastered", value: "20+", icon: <Zap size={24} /> },
  { label: "Years Experience", value: "01+", icon: <Clock size={24} /> },
  { label: "Cups of Coffee", value: "∞", icon: <Code2 size={24} /> },
];

const skills = [
  { name: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"], color: "bg-blue-500" },
  { name: "Backend", items: ["Node.js", "Express", "PostgreSQL", "MongoDB"], color: "bg-green-500" },
  { name: "Tools", items: ["Git", "Docker", "AWS", "Figma"], color: "bg-purple-500" },
];

const projects = [
  {
    title: "AI Sales Pitch Evaluator",
    desc: "AI system for Lenskart that scores sales videos using Gemini API & audio analysis.",
    tags: ["Node.js", "Gemini AI", "Google Sheets"],
    live: "https://lenskart-ai-interview-v3.vercel.app",
    github: "https://github.com/prashant7087/Lenskart-ai-interview-v3",
    color: "from-blue-500 to-indigo-500"
  },
  {
    title: "Calorie Sense",
    desc: "Smart nutrition tracking with AI insights for daily calorie management.",
    tags: ["Next.js", "AI", "Tailwind"],
    live: "https://www.caloriesense.online/",
    github: "https://github.com/prashant7087",
    color: "from-green-500 to-emerald-500"
  },
  {
    title: "AI Optical Fitter",
    desc: "Computer vision tool measuring PD/FH for eyewear using facial landmarks.",
    tags: ["Python", "MediaPipe", "OpenCV"],
    live: "https://advance-filter-project.vercel.app",
    github: "https://github.com/prashant7087/Advance-filter-project-",
    color: "from-purple-500 to-pink-500"
  },
  {
    title: "Truein Logger",
    desc: "Automated logging system with robust TypeScript architecture.",
    tags: ["TypeScript", "Automation"],
    live: "https://truein-logger.vercel.app",
    github: "https://github.com/prashant7087/truein-logger",
    color: "from-orange-500 to-red-500"
  },
];

// --- PHYSICS ENGINE: The "Bouncing Box" (Guaranteed Visibility) ---
const IconBall = ({ icon, initialX, initialY }: { icon: React.ReactNode, initialX: number, initialY: number }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Physics State
  const x = useRef(initialX);
  const y = useRef(initialY);
  // Slower, smoother velocity for "floating" feel
  const vx = useRef((Math.random() - 0.5) * 0.4);
  const vy = useRef((Math.random() - 0.5) * 0.4);
  const rot = useRef(Math.random() * 360);
  const vRot = useRef((Math.random() - 0.5) * 0.2);

  useEffect(() => {
    let animationFrameId: number;

    const update = () => {
      // 1. Move
      x.current += vx.current;
      y.current += vy.current;
      rot.current += vRot.current;

      // 2. Bounce off walls (Percentages)
      // We limit to 0-90% to keep icons fully inside the container
      if (x.current <= 0) { x.current = 0; vx.current *= -1; }
      if (x.current >= 90) { x.current = 90; vx.current *= -1; }
      if (y.current <= 0) { y.current = 0; vy.current *= -1; }
      if (y.current >= 85) { y.current = 85; vy.current *= -1; } // 85% to avoid bottom overflow

      // 3. Render
      if (containerRef.current) {
        containerRef.current.style.left = `${x.current}%`;
        containerRef.current.style.top = `${y.current}%`;
        containerRef.current.style.transform = `rotate(${rot.current}deg)`;
      }

      animationFrameId = requestAnimationFrame(update);
    };

    update();
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <motion.div
      ref={containerRef}
      className="absolute flex items-center justify-center bg-white p-3 md:p-4 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.08)] border border-slate-100 cursor-grab active:cursor-grabbing text-slate-700 hover:text-blue-600 hover:border-blue-200 transition-colors"
      style={{
        position: 'absolute',
        width: 'fit-content',
        willChange: 'transform, left, top' // Performance optimization
      }}
      drag
      dragConstraints={{ left: -100, right: 100, top: -100, bottom: 100 }}
      whileHover={{ scale: 1.1, zIndex: 50 }}
      whileTap={{ scale: 0.95 }}
    >
      <div className="text-2xl md:text-4xl">{icon}</div>
    </motion.div>
  );
};

const PhysicsBox = () => {
  // Initial positions spread out to cover the whole box (0-90%)
  const icons = [
    { icon: <FaReact />, x: 10, y: 10 },
    { icon: <SiNextdotjs />, x: 80, y: 15 },
    { icon: <SiTypescript />, x: 45, y: 45 },
    { icon: <FaNodeJs />, x: 15, y: 70 },
    { icon: <SiTailwindcss />, x: 70, y: 75 },
    { icon: <FaPython />, x: 30, y: 25 },
    { icon: <FaDocker />, x: 60, y: 30 },
    { icon: <SiFigma />, x: 20, y: 55 },
    { icon: <FaGitAlt />, x: 85, y: 50 },
    { icon: <SiJavascript />, x: 50, y: 80 },
    { icon: <SiMongodb />, x: 5, y: 35 },
    { icon: <SiOpencv />, x: 90, y: 30 },
    { icon: <FaAws />, x: 40, y: 10 },
  ];

  return (
    <div className="relative w-full h-[450px] md:h-[550px] bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f8fafc_1px,transparent_1px),linear-gradient(to_bottom,#f8fafc_1px,transparent_1px)] bg-[size:2rem_2rem]"></div>

      {/* Floating Gradients */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>

      {icons.map((item, i) => (
        <IconBall key={i} icon={item.icon} initialX={item.x} initialY={item.y} />
      ))}
    </div>
  );
};


// --- SECTIONS ---

const Section = ({ children, id, className = "" }: { children: React.ReactNode; id?: string; className?: string }) => (
  <section id={id} className={`py-20 px-6 md:px-12 max-w-7xl mx-auto ${className}`}>
    {children}
  </section>
);

export default function Portfolio() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return null;

  return (
    <div className="bg-white text-slate-900 min-h-screen font-sans">

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* PHOTO LOGO - Aesthetic Style */}
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-slate-200 shadow-sm relative">
              <img
                src="/profile.jpg"
                alt="Prashant Gupta"
                className="w-full h-full object-cover"
                onError={(e) => (e.target as HTMLImageElement).style.display = 'none'}
              />
              <div className="absolute inset-0 flex items-center justify-center font-bold text-slate-400 bg-slate-50 -z-10">PG</div>
            </div>
            <span className="font-bold text-lg text-slate-900">Prashant Gupta </span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-slate-500">
            <a href="#about" className="hover:text-blue-600 transition-colors">About</a>
            <a href="#projects" className="hover:text-blue-600 transition-colors">Projects</a>
            <a href="#skills" className="hover:text-blue-600 transition-colors">Skills</a>
            <a href="#contact" className="hover:text-blue-600 transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* HERO SECTION - Naman Ahuja Style */}
      <Section id="about" className="pt-40 min-h-screen flex flex-col lg:flex-row items-center gap-16">

        {/* Left Text */}
        <div className="w-full lg:w-1/2 order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 text-center lg:text-left">
              About <span className="text-blue-600">Me</span>
              <div className="h-1.5 w-20 bg-blue-600 rounded-full mt-2 mx-auto lg:mx-0"></div>
            </h2>

            <p className="text-lg text-slate-600 leading-relaxed mb-10 text-center lg:text-left">
              {personalInfo.bio}
            </p>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4 mb-10">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="bg-slate-50 p-6 rounded-2xl text-center hover:shadow-md transition-shadow"
              >
                <div className="text-blue-600 font-bold text-3xl mb-1">{stat.value}</div>
                <div className="text-slate-500 text-sm font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          <div className="flex justify-center lg:justify-start">
            <a
              href={personalInfo.socials.resume}
              download
              className="flex items-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-full font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 hover:shadow-xl hover:-translate-y-1 transition-all"
            >
              <Download size={20} /> Download Resume
            </a>
          </div>
        </div>

        {/* Right Physics Box */}
        <div className="w-full lg:w-1/2 order-1 lg:order-2">
          <PhysicsBox />
        </div>
      </Section>

      {/* SKILLS SECTION */}
      <Section id="skills" className="bg-slate-50 rounded-[3rem] my-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Skills & Expertise [cite: 24]</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            I'm passionate about continuous learning. Here are the tools I've mastered over the years.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skills.map((category, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100"
            >
              <div className={`w-12 h-12 ${category.color} rounded-xl mb-6 flex items-center justify-center text-white`}>
                <Layers size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-6">{category.name}</h3>
              <div className="space-y-4">
                {category.items.map((skill, j) => (
                  <div key={j}>
                    <div className="flex justify-between text-sm font-medium text-slate-700 mb-1">
                      <span>{skill}</span>
                      <span className="text-slate-400">85%</span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className={`h-full ${category.color} w-[85%] rounded-full`}></div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* FEATURED PROJECTS */}
      <Section id="projects">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Featured Projects </h2>
          <p className="text-slate-500">Some of my recent work that showcases my skills.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              {/* Project Image Gradient */}
              <div className={`h-48 w-full bg-gradient-to-r ${project.color} flex items-center justify-center`}>
                <Code2 className="text-white opacity-50" size={64} />
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-3">{project.title}</h3>
                <p className="text-slate-600 mb-6 leading-relaxed">{project.desc}</p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map((tag, t) => (
                    <span key={t} className="px-3 py-1 bg-slate-100 text-slate-600 rounded-lg text-xs font-bold uppercase tracking-wide">
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href={project.live}
                  target="_blank"
                  className="inline-flex items-center gap-2 text-blue-600 font-bold hover:gap-3 transition-all"
                >
                  Explore Project <ExternalLink size={18} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* CONTACT SECTION */}
      <Section id="contact" className="pb-32">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Let's Connect</h2>
          <p className="text-slate-500">Have a project in mind? I'd love to hear from you.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white rounded-[3rem] p-8 md:p-16 shadow-xl shadow-slate-200/50 border border-slate-100">

          {/* Contact Info */}
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl">
                <Mail size={24} />
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-900">Email</h4>
                <p className="text-slate-500">{personalInfo.email} [cite: 2]</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-4 bg-purple-50 text-purple-600 rounded-2xl">
                <MapPin size={24} />
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-900">Location</h4>
                <p className="text-slate-500">{personalInfo.location} [cite: 2]</p>
              </div>
            </div>

            <div className="pt-8">
              <h4 className="text-lg font-bold text-slate-900 mb-4">Follow Me</h4>
              <div className="flex gap-4">
                <a href={personalInfo.socials.github} className="p-4 bg-slate-100 rounded-2xl hover:bg-slate-900 hover:text-white transition-colors">
                  <Github size={24} />
                </a>
                <a href={personalInfo.socials.linkedin} className="p-4 bg-slate-100 rounded-2xl hover:bg-blue-600 hover:text-white transition-colors">
                  <Linkedin size={24} />
                </a>
              </div>
            </div>
          </div>

          {/* Form */}
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
              <input type="text" placeholder="Your name" className="w-full px-6 py-4 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 transition-colors" />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
              <input type="email" placeholder="your@email.com" className="w-full px-6 py-4 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 transition-colors" />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Message</label>
              <textarea placeholder="Tell me about your project..." rows={4} className="w-full px-6 py-4 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 transition-colors"></textarea>
            </div>
            <button className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
              <Send size={20} /> Send Message
            </button>
          </form>

        </div>
      </Section>

      <footer className="py-8 text-center text-slate-400 text-sm border-t border-slate-100">
        <p>© {new Date().getFullYear()} Prashant Gupta[cite: 1]. Built with Next.js & Tailwind.</p>
      </footer>
    </div>
  );
}