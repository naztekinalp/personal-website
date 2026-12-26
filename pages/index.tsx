import type { NextPage } from "next";
import Head from "next/head";
import Header from "../components/header/header";
import Hero from "../components/hero/hero";
import Work from "../components/work/work";
import Writing from "../components/writing/writing";
import styles from "../styles/index.module.scss";
import Background from "../components/background/background";

const Home: NextPage = () => {
  return (
    <div className={styles.container}>
      <Head>
        <title>Naz Tekinalp</title>
        <meta name="description" content="QA Lead & Project Manager | AI-Native Quality & Development. Computer Engineer focused on modern quality engineering, test automation, and AI-assisted development." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Header />

      <div className={styles.page}>
        <Hero />
        <Work />
        <Writing />
      </div>
      <Background />
    </div>
  );
};

export default Home;
