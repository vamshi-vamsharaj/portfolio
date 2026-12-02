import { Download, Mail, Code2 } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { ADDITIONAL_PROJECTS, PROFILE, PROJECTS } from "@/data/portfolio";
import { RESUME_PATH } from "@/constants";

const NAV = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="bg-bg border-t border-black/[0.07] pt-14 pb-8">
      <div className="max-w-[1160px] mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="font-serif text-[24px] text-text-1 mb-2.5 leading-none">
              V<span className="text-accent">.</span>S
            </div>
            <p className="text-[14px] text-text-3 leading-[1.7] max-w-[270px]">
              {PROFILE.role} based in {PROFILE.location}. Building production
              Agentic AI workflows, RAG systems, and scalable Next.js &amp;
              FastAPI applications.
            </p>
            <a
              href={RESUME_PATH}
              download="Vamshi_Shyamala_Resume.pdf"
              className="inline-flex items-center gap-1.5 mt-4 font-mono text-[12px] text-accent hover:underline"
            >
              <Download className="w-3.5 h-3.5" />
              Download Resume (PDF)
            </a>
          </div>

          {/* Navigate */}
          <div>
            <div className="text-[13px] font-medium text-text-1 mb-4 tracking-[0.02em]">
              Navigate
            </div>
            <div className="flex flex-col gap-2.5">
              {NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-[14px] text-text-3 hover:text-text-1 transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div>
            <div className="text-[13px] font-medium text-text-1 mb-4 tracking-[0.02em]">
              Featured Projects
            </div>
            <div className="flex flex-col gap-2.5">
              {PROJECTS.map((project) => (
                <a
                  key={project.id}
                  href={project.demo ?? project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[14px] text-text-3 hover:text-text-1 transition-colors"
                >
                  {project.name}
                </a>
              ))}
              {ADDITIONAL_PROJECTS.map((project) => (
                <a
                  key={project.name}
                  href={project.demo ?? project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[14px] text-text-3 hover:text-text-1 transition-colors"
                >
                  {project.name}
                </a>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div>
            <div className="text-[13px] font-medium text-text-1 mb-4 tracking-[0.02em]">
              Connect
            </div>
            <div className="flex flex-col gap-2.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="text-[14px] text-text-3 hover:text-text-1 transition-colors"
              >
                Email
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="text-[14px] text-text-3 hover:text-text-1 transition-colors"
              >
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-[14px] text-text-3 hover:text-text-1 transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={PROFILE.leetcode}
                target="_blank"
                rel="noreferrer"
                className="text-[14px] text-text-3 hover:text-text-1 transition-colors"
              >
                LeetCode
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-black/[0.07]">
          <span className="text-[13px] text-text-3">
            © 2026 {PROFILE.name}. Built with Next.js, TypeScript &amp; Framer
            Motion.
          </span>
          <div className="flex items-center gap-2.5">
            {[
              {
                label: "GitHub",
                href: PROFILE.github,
                icon: <GitHubIcon className="w-4 h-4" />,
              },
              {
                label: "LinkedIn",
                href: PROFILE.linkedin,
                icon: <LinkedInIcon className="w-4 h-4" />,
              },
              {
                label: "LeetCode",
                href: PROFILE.leetcode,
                icon: <Code2 className="w-4 h-4" />,
              },
              {
                label: "Email",
                href: `mailto:${PROFILE.email}`,
                icon: <Mail className="w-4 h-4" />,
              },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                aria-label={item.label}
                className="w-9 h-9 rounded-lg border border-black/[0.08] bg-surface flex items-center justify-center text-text-2 hover:text-accent hover:border-accent/30 hover:bg-accent-soft transition-all"
              >
                {item.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
