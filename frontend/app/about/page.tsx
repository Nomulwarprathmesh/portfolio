"use client";

import { ArrowLeft, Download, FileText } from "lucide-react";
import Link from "next/link"; 
import { useEffect, useRef, useState } from "react";

const skillCategories = [
  {
    title: "Frontend",
    skills: [
      { name: "React.js", level: 88 },
      { name: "Next.js", level: 85 },
      { name: "JavaScript (ES6+)", level: 90 },
      { name: "TypeScript", level: 78 },
      { name: "Tailwind CSS", level: 88 },
      { name: "Responsive Design", level: 85 },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", level: 78 },
      { name: "Express.js", level: 75 },
      { name: "MongoDB", level: 70 },
      { name: "PostgreSQL", level: 68 },
      { name: "REST APIs", level: 82 },
      { name: "Prisma ORM", level: 72 },
    ],
  },
  {
    title: "Android",
    skills: [
      { name: "Jetpack Compose", level: 75 },
      { name: "Kotlin", level: 72 },
      { name: "MVVM Architecture", level: 70 },
      { name: "Hilt (DI)", level: 65 },
    ],
  },
];

const expertise = [
  "Frontend Development",
  "Backend Development",
  "UI Redesign",
  "Learning New Tools",
  "Communication",
];

const education = [
  { degree: "Master in Computer Application (MCA)", institute: "Amity University", duration: "2023 – 2025" },
  { degree: "Bachelor in Computer Application (BCS)", institute: "BHMU University", duration: "2020 – 2023" },
];

const experience = [
  {
    role: "Web Development Intern",
    company: "N-Labs",
    duration: "3-Month Internship · 2024",
    points: [
      "Contributed to a CRM project — developed and maintained key dashboard modules to visualize client data and metrics",
      "Identified and fixed bugs across the codebase, improving application stability and performance",
      "Redesigned and revamped the UI of the company website, improving visual consistency and user experience",
      "Collaborated with the development team using Git for version control and code reviews",
    ],
  },
];

const certifications = [
  { title: "Web Development Certification – Udemy", year: "2025", description: "Full-stack development: HTML, CSS, JavaScript, React, Node.js, Express.js, MongoDB" },
  { title: "Cybersecurity Fundamentals – Udemy", year: "2024", description: "Network security, ethical hacking concepts, secure coding, data encryption" },
];

const researchPapers = [
  {
    title: "Research Paper — JETIR Publication",
    description: "Published research paper. Click to view or download the full paper.",
    link: "https://www.jetir.org/papers/JETIR2501348.pdf",
  },
];

function FadeIn({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const [width, setWidth] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setWidth(level), delay);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [level, delay]);

  return (
    <div ref={ref}>
      <div className="mb-1.5 flex items-baseline justify-between">
        <span className="text-sm font-medium text-[#1A1A1A]">{name}</span>
        <span className="text-xs text-[#1A1A1A]/50">{level}%</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#D4755A]/10">
        <div
          className="h-full rounded-full bg-[#D4755A] transition-all duration-1000 ease-out"
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}

function SkillCategoryCard({
  title,
  skills,
  delay,
}: {
  title: string;
  skills: { name: string; level: number }[];
  delay: number;
}) {
  return (
    <div className="rounded-2xl border border-[#D4755A]/10 bg-white/50 p-6 shadow-[0_8px_24px_rgba(212,117,90,0.08)] backdrop-blur-[20px] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(212,117,90,0.14)]">
      <h4 className="mb-5 text-lg font-semibold text-[#D4755A]">{title}</h4>
      <div className="space-y-4">
        {skills.map((skill, i) => (
          <SkillBar key={skill.name} name={skill.name} level={skill.level} delay={delay + i * 60} />
        ))}
      </div>
    </div>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-[#D4755A]/10 bg-white/50 p-6 shadow-[0_8px_24px_rgba(212,117,90,0.08)] backdrop-blur-[20px] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(212,117,90,0.14)]">
      {children}
    </div>
  );
}

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <div className="mx-auto max-w-4xl px-6 pb-24 pt-16 sm:px-8 sm:pt-24 lg:px-8">
        {/* Back + Download Resume buttons */}
        <FadeIn className="mb-10 flex flex-wrap items-center gap-3">
          
          <Link
            href="/"
            className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#D4755A] px-6 text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(212,117,90,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#C86549] hover:shadow-[0_12px_28px_rgba(212,117,90,0.32)]"
          >
            <ArrowLeft size={18} aria-hidden="true" />
            Back
          </Link>

          <a
            href="/resume.pdf"
            download="Prathmesh_Nomulwar_Resume.pdf"
            className="inline-flex h-12 items-center gap-2 rounded-xl border border-[#D4755A]/20 bg-white/50 px-6 text-[15px] font-semibold text-[#D4755A] shadow-[0_8px_24px_rgba(212,117,90,0.08)] backdrop-blur-[20px] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#D4755A]/5 hover:shadow-[0_12px_32px_rgba(212,117,90,0.14)]"
          >
            <Download size={18} aria-hidden="true" />
            Download Resume
          </a>
        </FadeIn>

        {/* Heading */}
        <FadeIn className="mb-16">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#D4755A]">
            Get to know me
          </p>
          <h1 className="text-5xl font-extrabold tracking-tight text-[#1A1A1A] md:text-6xl">
            About Me
          </h1>
        </FadeIn>

        {/* About */}
        <FadeIn className="mb-12">
          <h2 className="mb-4 text-2xl font-semibold text-[#1A1A1A]">About</h2>
          <div className="max-w-2xl space-y-3 text-lg leading-relaxed text-[#1A1A1A]/70">
            <p>
              I&apos;m Prathmesh Nomulwar, a full-stack web and Android developer
              based in India, currently pursuing my Master&apos;s in Computer
              Applications at Amity University. I build end-to-end products —
              from responsive, polished frontends to the backend systems and
              databases that power them — with a focus on clean architecture
              and real-world usability.
            </p>
            <p>
              My core stack spans React, Next.js, TypeScript, and Node.js on
              the web, and Jetpack Compose for native Android apps. I care
              deeply about design as much as engineering — every interface I
              ship is built with attention to spacing, motion, and detail, not
              just function.
            </p>
            <p>
              I completed a web development internship at N-Labs.AI, where I
              worked on CRM dashboards and UI redesign, and I now work as a
              freelance developer, partnering with SaaS, fintech, and EdTech

              startups to turn ideas into shipped products. I&apos;m always
              learning — currently deepening my skills across the full stack
              and staying close to how modern tools and AI are reshaping how
              software gets built.
            </p>
          </div>
        </FadeIn>

        {/* Skills */}
        <FadeIn className="mb-16">
          <h3 className="mb-6 text-2xl font-semibold text-[#1A1A1A]">Skills</h3>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {skillCategories.map((category, i) => (
              <SkillCategoryCard
                key={category.title}
                title={category.title}
                skills={category.skills}
                delay={i * 100}
              />
            ))}
          </div>
        </FadeIn>

        {/* Expertise */}
        <FadeIn className="mb-16">
          <h3 className="mb-6 text-2xl font-semibold text-[#1A1A1A]">Expertise</h3>
          <div className="flex flex-wrap gap-3">
            {expertise.map((item) => (
              <span
                key={item}
                className="rounded-full border border-[#D4755A]/20 bg-[#D4755A]/5 px-4 py-2 text-sm font-medium text-[#D4755A] backdrop-blur-sm transition-colors duration-300 hover:bg-[#D4755A]/10"
              >
                {item}
              </span>
            ))}
          </div>
        </FadeIn>

        {/* Education */}
        <FadeIn className="mb-16">
          <h3 className="mb-6 text-2xl font-semibold text-[#1A1A1A]">Education</h3>
          <div className="space-y-4">
            {education.map((edu) => (
              <Card key={edu.degree}>
                <div className="flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <h4 className="font-semibold text-[#1A1A1A]">{edu.degree}</h4>
                  <span className="text-sm text-[#1A1A1A]/50">{edu.duration}</span>
                </div>
                <p className="mt-1 text-[#1A1A1A]/70">{edu.institute}</p>
              </Card>
            ))}
          </div>
        </FadeIn>

        {/* Experience */}
        <FadeIn className="mb-16">
          <h3 className="mb-6 text-2xl font-semibold text-[#1A1A1A]">Experience</h3>
          <div className="space-y-4">
            {experience.map((exp) => (
              <Card key={exp.role}>
                <div className="flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <h4 className="font-semibold text-[#1A1A1A]">{exp.role}</h4>
                  <span className="text-sm text-[#1A1A1A]/50">{exp.duration}</span>
                </div>
                <p className="mt-1 font-medium text-[#D4755A]">{exp.company}</p>
                <ul className="mt-3 list-inside list-disc space-y-1.5 text-[#1A1A1A]/70">
                  {exp.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </FadeIn>

        {/* Certifications */}
        <FadeIn className="mb-16">
          <h3 className="mb-6 text-2xl font-semibold text-[#1A1A1A]">Certifications</h3>
          <div className="space-y-4">
            {certifications.map((cert) => (
              <Card key={cert.title}>
                <div className="flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <h4 className="font-semibold text-[#1A1A1A]">{cert.title}</h4>
                  <span className="text-sm text-[#1A1A1A]/50">{cert.year}</span>
                </div>
                <p className="mt-1 text-[#1A1A1A]/70">{cert.description}</p>
              </Card>
            ))}
          </div>
        </FadeIn>

        {/* Research Paper */}
        <FadeIn>
          <h3 className="mb-6 text-2xl font-semibold text-[#1A1A1A]">Research</h3>
          <div className="space-y-4">
            {researchPapers.map((paper) => (
              <a
                key={paper.title}
                href={paper.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-2xl border border-[#D4755A]/10 bg-white/50 p-6 shadow-[0_8px_24px_rgba(212,117,90,0.08)] backdrop-blur-[20px] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(212,117,90,0.14)]"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#D4755A]/10 text-[#D4755A]">
                    <FileText size={20} aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#1A1A1A]">{paper.title}</h4>
                    <p className="mt-1 text-[#1A1A1A]/70">{paper.description}</p>
                    <span className="mt-2 inline-block text-sm font-medium text-[#D4755A]">
                      View paper →
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </FadeIn>
      </div>
    </main>
  );
}
