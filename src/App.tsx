import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Mail } from "lucide-react";

/* =========================================================
   MAGIC SPARKLE CURSOR
   ========================================================= */

type Sparkle = {
  id: number;
  x: number;
  y: number;
  size: number;
  rotation: number;
  life: number;
};

function CursorSparkleTrail() {
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });

  const counter = useRef(0);
  const lastX = useRef(0);
  const lastY = useRef(0);
  const lastTime = useRef(0);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const now = performance.now();

      setCursor({
        x: event.clientX,
        y: event.clientY,
      });

      const dx = event.clientX - lastX.current;
      const dy = event.clientY - lastY.current;
      const distance = Math.sqrt(dx * dx + dy * dy);

      // Don't create too many particles
      if (now - lastTime.current < 22 || distance < 4) {
        return;
      }

      lastTime.current = now;
      lastX.current = event.clientX;
      lastY.current = event.clientY;

      const amount = Math.min(3, Math.max(1, Math.floor(distance / 12)));

      const newSparkles: Sparkle[] = [];

      for (let i = 0; i < amount; i++) {
        newSparkles.push({
          id: counter.current++,
          x: event.clientX + (Math.random() - 0.5) * 14,
          y: event.clientY + (Math.random() - 0.5) * 14,
          size: Math.random() * 7 + 5,
          rotation: Math.random() * 90,
          life: Math.random(),
        });
      }

      setSparkles((previous) => [
        ...previous.slice(-55),
        ...newSparkles,
      ]);
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  // Automatically remove old particles
  useEffect(() => {
    const timer = window.setInterval(() => {
      setSparkles((previous) => previous.slice(-35));
    }, 350);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999]">
      {/* =====================================================
          SPARKLES
         ===================================================== */}

      {sparkles.map((sparkle) => (
        <motion.span
          key={sparkle.id}
          initial={{
            opacity: 0,
            scale: 0,
            rotate: sparkle.rotation,
            x: "-50%",
            y: "-50%",
          }}
          animate={{
            opacity: [0, 1, 0.85, 0],
            scale: [0.2, 1.15, 0.8, 0],
            rotate: [
              sparkle.rotation,
              sparkle.rotation + 45,
              sparkle.rotation + 90,
            ],
            x: [
              "-50%",
              `${-50 + (Math.random() - 0.5) * 20}%`,
              `${-50 + (Math.random() - 0.5) * 35}%`,
            ],
            y: [
              "-50%",
              `${-50 + (Math.random() - 0.5) * 20}%`,
              `${-50 + (Math.random() - 0.5) * 40}%`,
            ],
          }}
          transition={{
            duration: 0.75 + sparkle.life * 0.35,
            ease: "easeOut",
          }}
          className="absolute block"
          style={{
            left: sparkle.x,
            top: sparkle.y,
            width: sparkle.size,
            height: sparkle.size,
          }}
        >
          {/* Four-point sparkle */}
          <span
            className="absolute inset-0"
            style={{
              clipPath:
                "polygon(50% 0%, 61% 39%, 100% 50%, 61% 61%, 50% 100%, 39% 61%, 0% 50%, 39% 39%)",
              background:
                "radial-gradient(circle, #ffffff 0%, #ddd6fe 35%, #a78bfa 65%, rgba(139,92,246,0) 100%)",
              filter:
                "drop-shadow(0 0 4px rgba(255,255,255,0.95)) drop-shadow(0 0 8px rgba(167,139,250,0.9)) drop-shadow(0 0 14px rgba(217,70,239,0.7))",
            }}
          />
        </motion.span>
      ))}

      {/* =====================================================
          SOFT PARTICLE DOTS
         ===================================================== */}

      {sparkles
        .filter((_, index) => index % 3 === 0)
        .map((sparkle) => (
          <motion.span
            key={`dot-${sparkle.id}`}
            initial={{
              opacity: 0,
              scale: 0,
            }}
            animate={{
              opacity: [0, 0.9, 0],
              scale: [0.3, 1, 0],
            }}
            transition={{
              duration: 0.8,
              ease: "easeOut",
            }}
            className="absolute rounded-full bg-violet-200"
            style={{
              left: sparkle.x + (Math.random() - 0.5) * 10,
              top: sparkle.y + (Math.random() - 0.5) * 10,
              width: 3,
              height: 3,
              boxShadow:
                "0 0 5px #c4b5fd, 0 0 10px #a78bfa, 0 0 16px #d946ef",
            }}
          />
        ))}

      {/* =====================================================
          SMALL GLOW AROUND CURSOR
         ===================================================== */}

      <motion.div
        className="absolute h-3 w-3 rounded-full bg-violet-200"
        animate={{
          opacity: [0.7, 1, 0.7],
          scale: [0.8, 1.15, 0.8],
        }}
        transition={{
          duration: 1.2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          left: cursor.x,
          top: cursor.y,
          transform: "translate(-50%, -50%)",
          boxShadow:
            "0 0 5px #ffffff, 0 0 10px #c4b5fd, 0 0 18px #a78bfa, 0 0 30px #d946ef",
        }}
      />
    </div>
  );
}

/* =========================================================
   APP
   ========================================================= */

function App() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* ================= CURSOR SPARKLES ================= */}

      <CursorSparkleTrail />

      {/* ================= NAVBAR ================= */}

      <nav className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a
            href="#home"
            className="text-xl font-bold tracking-wide"
          >
            Umra<span className="text-violet-400">.</span>
          </a>

          <div className="hidden gap-8 text-sm text-gray-300 md:flex">
            <a href="#about" className="transition hover:text-white">
              About
            </a>

            <a href="#skills" className="transition hover:text-white">
              Skills
            </a>

            <a href="#projects" className="transition hover:text-white">
              Projects
            </a>

            <a
              href="#education"
              className="transition hover:text-white"
            >
              Education
            </a>

            <a
              href="#contact"
              className="transition hover:text-white"
            >
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* ================= HERO ================= */}

      <section
        id="home"
        className="relative flex min-h-screen items-center justify-center overflow-hidden px-6"
      >
        <div className="absolute left-1/2 top-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/20 blur-[120px]" />

        <div className="mx-auto max-w-4xl pt-20 text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-5 text-sm font-medium uppercase tracking-[0.3em] text-violet-400"
          >
            Welcome to my portfolio
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl font-bold leading-tight sm:text-6xl md:text-7xl"
          >
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
              Umra
            </span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-5 text-2xl font-semibold text-gray-200 sm:text-3xl"
          >
            AI & Full Stack Developer
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mx-auto mt-6 max-w-2xl text-base leading-7 text-gray-400 sm:text-lg"
          >
            I build intelligent, scalable and user-focused applications
            using modern web technologies, artificial intelligence and
            machine learning.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <a
              href="#projects"
              className="rounded-full bg-white px-7 py-3 font-semibold text-black transition hover:scale-105"
            >
              View My Work
            </a>

            <a
              href="/Umra_Waqui_Resume.pdf"
              download="Umra_Waqui_Resume.pdf"
              className="rounded-full border border-white/20 px-7 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              Download Resume
            </a>

            <a
              href="#contact"
              className="rounded-full border border-white/20 px-7 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              Contact Me
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-10 flex justify-center gap-5"
          >
            <a
              href="https://github.com/TechUmra"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="rounded-full border border-white/10 p-3 text-gray-400 transition hover:border-white/30 hover:text-white"
            >
              <span className="text-sm font-bold">GH</span>
            </a>

            <a
              href="https://www.linkedin.com/in/umra-waqui-7365a3302"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="rounded-full border border-white/10 p-3 text-gray-400 transition hover:border-white/30 hover:text-white"
            >
              <span className="text-sm font-bold">in</span>
            </a>

            <a
              href="mailto:waquiumra@gmail.com"
              aria-label="Email"
              className="rounded-full border border-white/10 p-3 text-gray-400 transition hover:border-white/30 hover:text-white"
            >
              <Mail size={20} />
            </a>
          </motion.div>
        </div>

        {/* ================= SCROLL INDICATOR ================= */}

        <motion.a
          href="#about"
          animate={{ y: [0, 8, 0] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2"
          aria-label="Scroll to About section"
        >
          <div className="absolute -top-10 left-1/2 h-10 w-16 -translate-x-1/2">
            {[
              { left: "8%", delay: 0 },
              { left: "28%", delay: 0.3 },
              { left: "48%", delay: 0.6 },
              { left: "68%", delay: 0.2 },
              { left: "88%", delay: 0.5 },
            ].map((sparkle, index) => (
              <motion.span
                key={index}
                className="absolute text-violet-300"
                style={{ left: sparkle.left }}
                animate={{
                  y: [12, 0, -8],
                  opacity: [0, 1, 0],
                  scale: [0.4, 1, 0.3],
                }}
                transition={{
                  duration: 1.4,
                  delay: sparkle.delay,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
              >
                ✦
              </motion.span>
            ))}
          </div>

          <motion.div
            className="mx-auto h-8 w-px bg-gradient-to-b from-transparent via-violet-400 to-fuchsia-400"
            animate={{
              opacity: [0.3, 1, 0.3],
              scaleY: [0.8, 1.1, 0.8],
            }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <motion.div
            animate={{
              y: [0, 4, 0],
            }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="text-violet-300 drop-shadow-[0_0_8px_rgba(167,139,250,0.8)]"
          >
            <ArrowDown size={22} strokeWidth={1.8} />
          </motion.div>
        </motion.a>
      </section>

      {/* ================= ABOUT ================= */}

      <section
        id="about"
        className="relative overflow-hidden px-6 py-32"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-16">
            <p className="text-sm uppercase tracking-[0.3em] text-violet-400">
              About Me
            </p>

            <h2 className="mt-3 text-4xl font-bold sm:text-5xl">
              Turning ideas into
              <span className="text-violet-400">
                {" "}intelligent solutions.
              </span>
            </h2>
          </div>

          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-lg leading-8 text-gray-300">
                I'm a B.Tech Information Technology student with a strong
                interest in Artificial Intelligence, Machine Learning and
                Full-Stack Development.
              </p>

              <p className="mt-6 leading-7 text-gray-400">
                I enjoy building practical applications that combine
                intelligent technologies with modern web development.
                From AI-powered platforms to full-stack applications,
                I focus on creating solutions that are useful, scalable
                and user-friendly.
              </p>

              <p className="mt-6 leading-7 text-gray-400">
                I continuously explore new technologies, improve my
                development skills and turn ideas into working projects.
              </p>

              <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <p className="text-sm font-medium text-violet-400">
                  Currently focused on
                </p>

                <p className="mt-2 text-gray-300">
                  AI/ML • Full-Stack Development • Intelligent Applications
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:-translate-y-1 hover:bg-white/[0.06]">
                <div className="mb-4 text-3xl">🤖</div>
                <h3 className="text-xl font-semibold">AI & ML</h3>
                <p className="mt-3 text-sm leading-6 text-gray-400">
                  Building intelligent solutions using machine learning,
                  data processing and AI technologies.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:-translate-y-1 hover:bg-white/[0.06]">
                <div className="mb-4 text-3xl">💻</div>
                <h3 className="text-xl font-semibold">
                  Full-Stack Development
                </h3>
                <p className="mt-3 text-sm leading-6 text-gray-400">
                  Developing responsive web applications with modern
                  frontend and backend technologies.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:-translate-y-1 hover:bg-white/[0.06]">
                <div className="mb-4 text-3xl">🚀</div>
                <h3 className="text-xl font-semibold">Problem Solving</h3>
                <p className="mt-3 text-sm leading-6 text-gray-400">
                  Turning real-world problems into practical and
                  technology-driven solutions.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:-translate-y-1 hover:bg-white/[0.06]">
                <div className="mb-4 text-3xl">🧠</div>
                <h3 className="text-xl font-semibold">
                  Continuous Learning
                </h3>
                <p className="mt-3 text-sm leading-6 text-gray-400">
                  Exploring new technologies and continuously improving
                  development and AI skills.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SKILLS ================= */}

      <section id="skills" className="relative px-6 py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16">
            <p className="text-sm uppercase tracking-[0.3em] text-violet-400">
              My Toolkit
            </p>

            <h2 className="mt-3 text-4xl font-bold sm:text-5xl">
              Skills & Technologies
            </h2>

            <p className="mt-5 max-w-2xl leading-7 text-gray-400">
              Technologies and tools I use to build intelligent,
              scalable and modern applications.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                title: "Programming",
                skills: ["Python", "JavaScript", "TypeScript"],
              },
              {
                title: "Frontend Development",
                skills: ["React", "HTML", "CSS", "Tailwind CSS"],
              },
              {
                title: "Backend Development",
                skills: ["Django", "FastAPI", "Node.js", "Express.js"],
              },
              {
                title: "Databases",
                skills: ["MongoDB", "PostgreSQL", "MySQL", "SQLite"],
              },
              {
                title: "AI & Machine Learning",
                skills: [
                  "Machine Learning",
                  "Artificial Intelligence",
                  "Data Analysis",
                  "AI APIs",
                ],
              },
              {
                title: "Tools & Platforms",
                skills: ["Git", "GitHub", "VS Code", "Vite"],
              },
            ].map((category) => (
              <div
                key={category.title}
                className="rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition duration-300 hover:-translate-y-1 hover:bg-white/[0.05]"
              >
                <h3 className="text-xl font-semibold">
                  {category.title}
                </h3>

                <div className="mt-5 flex flex-wrap gap-3">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-violet-400/20 bg-violet-400/10 px-4 py-2 text-sm text-violet-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PROJECTS ================= */}

      <section id="projects" className="relative px-6 py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16">
            <p className="text-sm uppercase tracking-[0.3em] text-violet-400">
              Featured Work
            </p>

            <h2 className="mt-3 text-4xl font-bold sm:text-5xl">
              Projects I've Built
            </h2>

            <p className="mt-5 max-w-2xl leading-7 text-gray-400">
              A collection of projects where I explore AI, full-stack
              development, machine learning and real-world problem solving.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {/* DetectiVerse */}

            <div className="group rounded-3xl border border-violet-400/20 bg-violet-400/[0.03] p-7 transition duration-300 hover:-translate-y-2 hover:border-violet-400/40 hover:bg-white/[0.05]">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-violet-400">
                    AI • Investigation Game
                  </p>

                  <h3 className="mt-2 text-2xl font-bold">
                    DetectiVerse-AI
                  </h3>
                </div>

                <span className="text-3xl">🕵️</span>
              </div>

              <p className="mt-5 leading-7 text-gray-400">
                An AI-powered detective investigation game where players
                investigate cases, analyze evidence, discover clues and
                solve mysteries through interactive gameplay.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  "React",
                  "Python",
                  "FastAPI",
                  "AI",
                  "REST API",
                  "SQLite",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-white/5 px-3 py-1.5 text-xs text-gray-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-7">
                <a
                  href="https://github.com/TechUmra/DetectiVerse-AI"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-medium text-white transition hover:text-violet-400"
                >
                  GitHub →
                </a>
              </div>
            </div>

            {/* HMS */}

            <div className="group rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition duration-300 hover:-translate-y-2 hover:border-violet-400/30 hover:bg-white/[0.05]">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-violet-400">
                    Full Stack
                  </p>

                  <h3 className="mt-2 text-2xl font-bold">
                    Hospital Management System
                  </h3>
                </div>

                <span className="text-3xl">🏥</span>
              </div>

              <p className="mt-5 leading-7 text-gray-400">
                A full-stack hospital management application designed
                to organize hospital operations and provide a centralized
                system for managing healthcare-related information.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {["React", "Django", "REST API", "Database"].map(
                  (tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-white/5 px-3 py-1.5 text-xs text-gray-300"
                    >
                      {tech}
                    </span>
                  )
                )}
              </div>

              <div className="mt-7">
                <a
                  href="https://github.com/TechUmra/HMS"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-medium text-white transition hover:text-violet-400"
                >
                  GitHub →
                </a>
              </div>
            </div>

            {/* AI Fake News Detector */}

            <div className="group rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition duration-300 hover:-translate-y-2 hover:border-violet-400/30 hover:bg-white/[0.05]">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-violet-400">
                    Machine Learning • NLP
                  </p>

                  <h3 className="mt-2 text-2xl font-bold">
                    AI Fake News Detector
                  </h3>
                </div>

                <span className="text-3xl">📰</span>
              </div>

              <p className="mt-5 leading-7 text-gray-400">
                A machine learning based application that analyzes news
                content and predicts whether the provided information is
                likely to be real or fake.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  "Python",
                  "Machine Learning",
                  "NLP",
                  "Flask",
                  "scikit-learn",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-white/5 px-3 py-1.5 text-xs text-gray-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-7">
                <a
                  href="https://github.com/TechUmra/AI-Fake-News-Detector"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-medium text-white transition hover:text-violet-400"
                >
                  GitHub →
                </a>
              </div>
            </div>

            {/* Forensic Scanner */}

            <div className="group rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition duration-300 hover:-translate-y-2 hover:border-violet-400/30 hover:bg-white/[0.05]">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-violet-400">
                    Digital Forensics
                  </p>

                  <h3 className="mt-2 text-2xl font-bold">
                    Forensic Scanner
                  </h3>
                </div>

                <span className="text-3xl">🔎</span>
              </div>

              <p className="mt-5 leading-7 text-gray-400">
                A digital forensics focused application that analyzes
                submitted content and helps identify potentially risky
                or suspicious information.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  "Python",
                  "Digital Forensics",
                  "AI",
                  "Web Development",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-white/5 px-3 py-1.5 text-xs text-gray-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-7">
                <a
                  href="https://github.com/TechUmra/Forensics-Scanner"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-medium text-white transition hover:text-violet-400"
                >
                  GitHub →
                </a>
              </div>
            </div>

            {/* BhojanGo */}

            <div className="group relative overflow-hidden rounded-3xl border border-amber-400/20 bg-amber-400/[0.03] p-7 transition duration-300 hover:-translate-y-2 hover:border-amber-400/40 md:col-span-2">
              <div className="absolute right-5 top-5 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-300">
                🏆 5th Position
              </div>

              <div className="flex items-start justify-between pr-28">
                <div>
                  <p className="text-sm text-amber-400">
                    Social Impact • Hackathon
                  </p>

                  <h3 className="mt-2 text-2xl font-bold">
                    BhojanGo
                  </h3>
                </div>

                <span className="text-3xl">🍱</span>
              </div>

              <p className="mt-5 leading-7 text-gray-300">
                BhojanGo is a social-impact platform designed to reduce
                food waste by connecting restaurants, wedding and event
                organizers with NGOs and communities that need fresh
                surplus food.
              </p>

              <p className="mt-4 leading-7 text-gray-400">
                The platform encourages food providers to contribute
                unused surplus food through a reward-based Stars system,
                giving contributors recognition and greater visibility
                on the platform.
              </p>

              <div className="mt-6 rounded-xl border border-amber-400/20 bg-amber-400/5 px-4 py-3">
                <p className="text-sm font-semibold text-amber-300">
                  🏆 5th Position — Aviothic 2.0 Hackathon
                </p>

                <p className="mt-1 text-xs text-gray-400">
                  Team-based social impact project
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  "Next.js",
                  "React",
                  "JavaScript",
                  "Git",
                  "GitHub",
                  "Vercel",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-white/5 px-3 py-1.5 text-xs text-gray-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <p className="mt-5 text-sm text-gray-500">
                Developed as a team project during Aviothic 2.0 Hackathon.
              </p>

              <div className="mt-6">
                <a
                  href="https://github.com/TechUmra/SyntaxNinjas_Aviothic2.0"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-medium text-white transition hover:text-amber-300"
                >
                  GitHub →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= EDUCATION ================= */}

      <section id="education" className="relative px-6 py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16">
            <p className="text-sm uppercase tracking-[0.3em] text-violet-400">
              My Journey
            </p>

            <h2 className="mt-3 text-4xl font-bold sm:text-5xl">
              Education & Achievements
            </h2>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
              <div className="flex items-start gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-violet-400/10 text-2xl">
                  🎓
                </div>

                <div>
                  <p className="text-sm text-violet-400">
                    2023 — 2027
                  </p>

                  <h3 className="mt-1 text-2xl font-bold">
                    Bachelor of Technology
                  </h3>

                  <p className="mt-1 text-gray-300">
                    Information Technology
                  </p>
                </div>
              </div>

              <div className="mt-7 border-t border-white/10 pt-6">
                <p className="font-medium text-white">
                  Kanpur Institute of Technology, Kanpur
                </p>

                <p className="mt-2 text-sm text-gray-400">
                  Dr. A.P.J. Abdul Kalam Technical University (AKTU)
                </p>

                <div className="mt-6 inline-flex rounded-full border border-violet-400/20 bg-violet-400/10 px-4 py-2">
                  <span className="text-sm text-violet-300">
                    6th Semester SGPA:{" "}
                    <strong>8.19 / 10</strong>
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
              <div className="flex items-start gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-amber-400/10 text-2xl">
                  🏆
                </div>

                <div>
                  <p className="text-sm text-amber-400">
                    Highlights
                  </p>

                  <h3 className="mt-1 text-2xl font-bold">
                    Achievements
                  </h3>
                </div>
              </div>

              <div className="mt-7 space-y-5">
                <div className="rounded-2xl border border-amber-400/10 bg-amber-400/[0.03] p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="font-semibold">
                        5th Position — Aviothic 2.0
                      </h4>

                      <p className="mt-2 text-sm leading-6 text-gray-400">
                        Secured 5th position as part of a team project
                        during the Aviothic 2.0 Hackathon.
                      </p>
                    </div>

                    <span className="text-xl">🏆</span>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                  <h4 className="font-semibold">
                    AKTU AI Tech Confluence 2025
                  </h4>

                  <p className="mt-2 text-sm leading-6 text-gray-400">
                    Participated in a hackathon event during AKTU AI Tech
                    Confluence 2025, powered by HCL GUVI.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.03] p-8">
            <div className="flex items-start gap-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-400/10 text-2xl">
                📜
              </div>

              <div>
                <p className="text-sm text-emerald-400">
                  Certifications
                </p>

                <h3 className="mt-1 text-2xl font-bold">
                  Learning & Professional Development
                </h3>
              </div>
            </div>

            <div className="mt-7 grid gap-5 md:grid-cols-2">
              <div className="rounded-2xl border border-white/10 p-5">
                <p className="text-sm text-emerald-400">
                  September 2025
                </p>

                <h4 className="mt-2 font-semibold">
                  TCS Data Analytics Job Simulation
                </h4>

                <p className="mt-2 text-sm text-gray-400">
                  Forage
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 p-5">
                <h4 className="font-semibold">
                  NIELIT O-Level Certificate
                </h4>

                <p className="mt-2 text-sm leading-6 text-gray-400">
                  Completed the NIELIT O-Level course with practical
                  knowledge of IT tools, programming fundamentals and
                  web designing concepts.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CONTACT ================= */}

      <section id="contact" className="relative px-6 py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14">
            <p className="text-sm uppercase tracking-[0.3em] text-violet-400">
              Get In Touch
            </p>

            <h2 className="mt-3 text-4xl font-bold sm:text-5xl">
              Let's Connect
            </h2>

            <p className="mt-5 max-w-2xl leading-7 text-gray-400">
              Have a project idea, opportunity or just want to connect?
              Feel free to reach out.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
              <h3 className="text-2xl font-semibold">
                Contact Information
              </h3>

              <div className="mt-8 space-y-6">
                <a
                  href="mailto:waquiumra@gmail.com"
                  className="flex items-center gap-4 rounded-2xl border border-white/10 p-5 transition hover:border-violet-400/30 hover:bg-white/[0.04]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-400/10 text-xl">
                    ✉️
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">
                      Email
                    </p>

                    <p className="mt-1 text-gray-200">
                      waquiumra@gmail.com
                    </p>
                  </div>
                </a>

                <a
                  href="https://github.com/TechUmra"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 rounded-2xl border border-white/10 p-5 transition hover:border-violet-400/30 hover:bg-white/[0.04]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-400/10 text-sm font-bold">
                    GH
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">
                      GitHub
                    </p>

                    <p className="mt-1 text-gray-200">
                      github.com/TechUmra
                    </p>
                  </div>
                </a>

                <a
                  href="https://www.linkedin.com/in/umra-waqui-7365a3302"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 rounded-2xl border border-white/10 p-5 transition hover:border-violet-400/30 hover:bg-white/[0.04]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-400/10 text-sm font-bold">
                    in
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">
                      LinkedIn
                    </p>

                    <p className="mt-1 text-gray-200">
                      Connect with me on LinkedIn
                    </p>
                  </div>
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
              <h3 className="text-2xl font-semibold">
                Have an idea?
              </h3>

              <p className="mt-4 leading-7 text-gray-400">
                I'm always interested in learning, collaborating and
                building meaningful technology solutions.
              </p>

              <a
                href="mailto:waquiumra@gmail.com"
                className="mt-8 inline-flex rounded-full bg-white px-7 py-3 font-semibold text-black transition hover:scale-105"
              >
                Send Me an Email
              </a>

              <div className="mt-12 rounded-2xl border border-violet-400/10 bg-violet-400/[0.03] p-6">
                <p className="text-sm text-violet-400">
                  Currently interested in
                </p>

                <p className="mt-3 leading-7 text-gray-300">
                  AI/ML • Full-Stack Development • Software Projects •
                  Hackathons • Learning Opportunities
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}

      <footer className="border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm text-gray-500 sm:flex-row">
          <p>
            © 2026 Umra Waqui. All rights reserved.
          </p>

          <div className="flex gap-5">
            <a
              href="https://github.com/TechUmra"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-white"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/umra-waqui-7365a3302"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-white"
            >
              LinkedIn
            </a>

            <a
              href="#home"
              className="transition hover:text-white"
            >
              Back to top ↑
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}

export default App;