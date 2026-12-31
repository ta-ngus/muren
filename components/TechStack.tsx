import Reveal from "@/components/Reveal";
import { title } from "process";

const groups = [
    {
        title: "Frontend & Mobile",
        items: ["React", "Next.js", "React Native", "Expo", "TypeScript", "JavaScript", "HTML5", "CSS3"],
    },
    {
        title: "Backend & Databases",
        items: ["Python", "Node.js", "Express.js", "Django", "PostgreSQL", "MySQL", "Supabase", "Firebase"],
    },
    {
        title: "Integrations & Engineering",
        items: [
            "REST APIs",
            "M-PESA",
            "KRA eTIMS",
            "Payment Integrations",
            "Document Processing",
            "Financial Data Processing",
            "Authentication",
            "Cloud Deployment",
        ],
    },
    {
        title: "Development & Infrastructure",
        items: ["Git", "GitHub", "Expo EAS", "Firebase Hosting", "Linux / Bash"],
    },
];

export default function TechStack() {
    return(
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
                                    {g.items.map((item) => (
                                        <li
                                          key={item}
                                          className="border border-surface-border bg-background px-3 py-1.5 text-sm text-foreground">
                                            {item}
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