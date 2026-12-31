import type { IconType } from "react-icons";
import {
  SiReact,
  SiNextdotjs,
  SiExpo,
  SiTypescript,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiPython,
  SiNodedotjs,
  SiExpress,
  SiDjango,
  SiPostgresql,
  SiMysql,
  SiSupabase,
  SiFirebase,
  SiGit,
  SiGithub,
  SiGnubash,
} from "react-icons/si";
import Reveal from "@/components/Reveal";

type Item = { label: string; icon?: IconType };

const groups: { title: string; items: Item[] }[] = [
  {
    title: "Frontend & Mobile",
    items: [
      { label: "React", icon: SiReact },
      { label: "Next.js", icon: SiNextdotjs },
      { label: "React Native", icon: SiReact },
      { label: "Expo", icon: SiExpo },
      { label: "TypeScript", icon: SiTypescript },
      { label: "JavaScript", icon: SiJavascript },
      { label: "HTML5", icon: SiHtml5 },
      { label: "CSS3", icon: SiCss },
    ],
  },
  {
    title: "Backend & Databases",
    items: [
      { label: "Python", icon: SiPython },
      { label: "Node.js", icon: SiNodedotjs },
      { label: "Express.js", icon: SiExpress },
      { label: "Django", icon: SiDjango },
      { label: "PostgreSQL", icon: SiPostgresql },
      { label: "MySQL", icon: SiMysql },
      { label: "Supabase", icon: SiSupabase },
      { label: "Firebase", icon: SiFirebase },
    ],
  },
  {
    title: "Integrations & Engineering",
    items: [
      { label: "REST APIs" },
      { label: "M-PESA" },
      { label: "KRA eTIMS" },
      { label: "Payment Integrations" },
      { label: "Document Processing" },
      { label: "Financial Data Processing" },
      { label: "Authentication" },
      { label: "Cloud Deployment" },
    ],
  },
  {
    title: "Development & Infrastructure",
    items: [
      { label: "Git", icon: SiGit },
      { label: "GitHub", icon: SiGithub },
      { label: "Expo EAS", icon: SiExpo },
      { label: "Firebase Hosting", icon: SiFirebase },
      { label: "Linux / Bash", icon: SiGnubash },
      { label: "Networking" },
      { label: "IT Support" },
    ],
  },
];

export default function TechStack() {
  return (
    <section className="bg-surface py-24">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <div className="max-w-2xl mb-14">
            <p className="font-[family-name:var(--font-mono)] text-xs tracking-widest uppercase text-blue mb-3">
              Technologies &amp; capabilities
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold text-foreground">Our engineering toolkit</h2>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-x-16 gap-y-12">
          {groups.map((g, i) => (
            <Reveal key={g.title} direction={i % 2 === 0 ? "left" : "right"} delay={(Math.floor(i / 2) % 2) * 100}>
              <div className="border-t border-surface-border hover:border-blue transition-colors pt-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">{g.title}</h3>
                <ul className="flex flex-wrap gap-2">
                  {g.items.map(({ label, icon: Icon }) => (
                    <li
                      key={label}
                      className="group flex items-center gap-2 border border-surface-border bg-background px-3 py-2 text-sm text-foreground transition-colors hover:border-blue"
                    >
                      {Icon && (
                        <Icon
                          className="h-4 w-4 shrink-0 text-slate transition-colors group-hover:text-blue"
                          aria-hidden="true"
                        />
                      )}
                      {label}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}