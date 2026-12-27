import Link from "next/link";
import Image from "next/image";
import style from "./hero.module.scss";
import GitHubIcon from "../../assets/icons/github.svg";
import MailIcon from "../../assets/icons/mail.svg";
import MediumIcon from "../../assets/icons/medium.svg";
import LinkedInIcon from "../../assets/icons/linkedin.svg";
import { useState } from "react";
import Unicorn from "../unicorn/unicorn";
import Tooltip from "../tooltip/tooltip";

const tools = [
  "Claude Code",
  "AI Agents",
  "Playwright",
  "Appium",
  "TypeScript",
  "Cucumber",
  "Jenkins",
  "Jira",
];

const certs = [
  "ISTQB CTFL",
  "ISTQB CTFL-AT",
  "PSM I",
  "PSM II",
  "PSPO I",
  "PAL I",
  "PSPBM",
  "PPDV",
  "PSM-AI",
  "Salesforce AI Associate",
];

const Hero = () => {
  const [isCopied, setIsCopied] = useState<boolean>(false);

  const tooltipContent = (
    <div>
      {isCopied ? (
        <div>Successfully copied!</div>
      ) : (
        <>
          <div>Click to copy to clipboard</div>
          <div>tekinalpnaz@gmail.com</div>
        </>
      )}
    </div>
  );

  return (
    <div className={style.hero__container}>
      <Unicorn />
      <h1 className={style.hero__title}>Hey, I'm Naz 👋</h1>

      <p className={style.hero__subtitle}>
        QA Lead & Project Manager focused on AI-native quality engineering and end-to-end delivery.
        <br />
        Building reliable systems with AI-assisted testing and clear release signals.
      </p>

      <div className={style.hero__section}>
        <div className={style.hero__label}>Tools</div>
        <div className={style.hero__tags}>
          {tools.map((item) => (
            <span key={item} className={style.hero__tag}>{item}</span>
          ))}
        </div>
      </div>

      <div className={style.hero__section}>
        <div className={style.hero__label}>Certifications</div>
        <div className={style.hero__tags}>
          {certs.map((item) => (
            <span key={item} className={style.hero__tag}>{item}</span>
          ))}
        </div>
      </div>

      <p className={style.hero__connect}>Let's connect ✨</p>

      <div className={style.hero__links}>
        <Tooltip content={<div>GitHub</div>}>
          <Link href="https://github.com/naztekinalp" target="_blank" rel="noreferrer noopener" title="GitHub">
            <Image src={GitHubIcon} alt="GitHub" />
          </Link>
        </Tooltip>
        <Tooltip content={tooltipContent}>
          <Image
            style={{ cursor: "pointer" }}
            src={MailIcon}
            alt="Mail"
            height={27}
            width={33}
            onClick={() => {
              navigator.clipboard.writeText("tekinalpnaz@gmail.com");
              setIsCopied(true);
              setTimeout(() => setIsCopied(false), 2000);
            }}
          />
        </Tooltip>
        <Tooltip content={<div>Medium</div>}>
          <Link href="https://medium.com/@naztekinalp" target="_blank" rel="noreferrer noopener" title="Medium">
            <Image src={MediumIcon} alt="Medium" />
          </Link>
        </Tooltip>
        <Tooltip content={<div>LinkedIn</div>}>
          <Link href="https://www.linkedin.com/in/naztekinalp" target="_blank" rel="noreferrer noopener" title="LinkedIn">
            <Image src={LinkedInIcon} alt="LinkedIn" />
          </Link>
        </Tooltip>
      </div>
    </div>
  );
};

export default Hero;
