import Link from "next/link";
import style from "./writing.module.scss";

const articles = [
  {
    title: "AI built the app in 10 minutes. Then the real work started.",
    url: "https://medium.com/@naztekinalp/ai-built-the-app-in-10-minutes-then-the-real-work-started-f0b747ccbbd1",
  },
  {
    title: "From QA Engineer to QA Lead",
    url: "https://medium.com/@naztekinalp/from-qa-engineer-to-qa-lead-what-really-changes-2c7a98fc1130",
  },
  {
    title: "Why “We’ll Test Later” Always Costs More",
    url: "https://medium.com/@naztekinalp/why-well-test-later-always-costs-more-3a90b20f4d73",
  },
  {
    title: "Agile Testing in Real Life: What They Don’t Teach You in Courses",
    url: "https://medium.com/@naztekinalp/agile-testing-in-real-life-what-they-dont-teach-you-in-courses-ff19dcaf3a17",
  },
  {
    title: "Building Stronger Bridges with Developers",
    url: "https://medium.com/@naztekinalp/building-stronger-bridges-with-developers-how-qa-can-improve-collaboration-0561ca32e063",
  },
  {
    title: "The Whole Team Is Responsible For Quality",
    url: "https://medium.com/@naztekinalp/the-whole-team-is-responsible-for-quality-813a18763b68",
  },
  {
    title: "You Can’t Test Everything. So What Should You Test?",
    url: "https://medium.com/@naztekinalp/you-cant-test-everything-so-what-should-you-test-683832883812",
  },
  {
    title: "Essential Features In Test Management Tools",
    url: "https://wearecommunity.io/communities/proquality/articles/5044",
  },
  {
    title: "Top 5 Functional Testing Tools for Automation",
    url: "https://www.thetesttribe.com/blog/top-functional-testing-tools/",
  },
];

const Writing = () => {
  return (
    <section className={style.writing}>
      <h2 className={style.title}>Writing</h2>
      <div className={style.list}>
        {articles.map((a) => (
          <Link key={a.url} href={a.url} target="_blank" rel="noreferrer" className={style.item}>
            {a.title}
          </Link>
        ))}
      </div>
      <Link href="https://medium.com/@naztekinalp" target="_blank" rel="noreferrer" className={style.more}>
        More on Medium →
      </Link>
    </section>
  );
};

export default Writing;
