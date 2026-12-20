import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/portfolio/site-nav";
import {
  About,
  Certifications,
  Contact,
  Education,
  Experience,
  Hero,
  Projects,
  Stats,
} from "@/components/portfolio/sections";

const title = "Aspaan Kaur — Cloud Builder & Full-Stack Developer";
const description =
  "Computer Science undergrad at GCEM Bengaluru, former AWS Student Builder Group Lead and ISC2 Certified in Cybersecurity. Projects, experience and skills.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div id="top" className="relative min-h-screen overflow-x-clip bg-background">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-dots" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[900px] bg-aura" />
      <div className="relative">
        <SiteNav />
        <main>
          <Hero />
          <Stats />
          <About />
          <Projects />
          <Experience />
          <Certifications />
          <Education />
          <Contact />
        </main>
      </div>
    </div>
  );
}
