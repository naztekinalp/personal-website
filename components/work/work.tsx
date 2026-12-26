import Link from "next/link";
import style from "./work.module.scss";

const projects = [
  {
    name: "release-light",
    desc: "AI-assisted release readiness with clear signals and less noise.",
    url: "https://github.com/naztekinalp/release-light",
  },
  {
    name: "quality-command-center",
    desc: "Unified Quality Command Center for QA teams.",
    url: "https://github.com/naztekinalp/quality-command-center",
  },
  {
    name: "ai-qa-copilot",
    desc: "Conversational AI assistant for quality engineering.",
    url: "https://github.com/naztekinalp/ai-qa-copilot",
  },
  {
    name: "ai-qa-playbook",
    desc: "AI-Native Quality Engineering playbook and practices.",
    url: "https://github.com/naztekinalp/ai-qa-playbook",
  },
];

const Work = () => {
  return (
    <section className={style.work}>
      <h2 className={style.title}>Selected Work</h2>
      <div className={style.grid}>
        {projects.map((p) => (
          <Link key={p.name} href={p.url} target="_blank" rel="noreferrer" className={style.card}>
            <div className={style.name}>{p.name}</div>
            <div className={style.desc}>{p.desc}</div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Work;
