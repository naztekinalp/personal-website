import Link from "next/link";
import style from "./writing.module.scss";

const articles = [
  {
    title: "You Can’t Test Everything. So What Should You Test?",
    url: "https://medium.com/@naztekinalp/you-cant-test-everything-so-what-should-you-test-683832883812",
  },
  {
    title: "From QA Engineer to QA Lead",
    url: "https://medium.com/@naztekinalp/from-qa-engineer-to-qa-lead-what-really-changes-2c7a98fc1130",
  },
  {
    title: "AI built the app in 10 minutes. Then the real work started.",
    url: "https://medium.com/@naztekinalp/ai-built-the-app-in-10-minutes-then-the-real-work-started-f0b747ccbbd1",
  },
  {
    title: "Essential Features In Test Management Tools",
    url: "https://wearecommunity.io/communities/proquality/articles/5044",
  },
  {
    title: "Crafting Effective Bug Reports",
    url: "https://wearecommunity.io/communities/proquality/articles/4526",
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
