import { Button } from "@/components/button";
import { HeaderCat } from "@/components/header-category";
import { MainTextBlock, Subtitle } from "@/components/main-text";
import NumberedItem from "@/components/numbered-item";
import { ProjectCard } from "@/components/ProjectCard";
import { PROJECT_CARDS } from "@/data/projectCards";
import { ComponentShowcase } from "./ComponentShowcase";

const projectCardDemo = PROJECT_CARDS.find((c) => c.id === "maya");

export function ComponentsSection() {
  return (
    <section id="components" className="scroll-mt-28">
      <h2 className="mb-2">Components</h2>
      <p className="mb-8 max-w-2xl font-lato text-brand-secondary-60">
        Live production components. Case-study-only patterns are deferred to v2.
      </p>

      <div className="flex flex-col gap-12">
        <ComponentShowcase
          title="Button — Primary"
          description="src/components/button.tsx — solid black, used in nav resume CTA."
        >
          <Button label="Resume" onClick={() => {}} variant="primary" />
        </ComponentShowcase>

        <ComponentShowcase
          title="Button — Secondary"
          description="src/components/button.tsx — outlined, same dimensions as primary. Hover fills solid dark."
        >
          <Button label="View all projects" onClick={() => {}} variant="secondary" />
        </ComponentShowcase>

        <ComponentShowcase
          title="Subtitle"
          description="Eyebrow label (h6) for case study sections."
        >
          <Subtitle label="Project context" />
        </ComponentShowcase>

        <ComponentShowcase
          title="MainTextBlock"
          description="Title + body block for case studies (light and dark)."
        >
          <div className="flex flex-col gap-8">
            <MainTextBlock
              title="Section title example"
              description="Supporting paragraph for a case study section. Uses h4 + p from global styles."
            />
            <div className="rounded-lg bg-brand-secondary-80-bg p-6">
              <MainTextBlock
                title="Dark theme block"
                description="isDarkTheme applies light text on dark backgrounds."
                isDarkTheme
              />
            </div>
          </div>
        </ComponentShowcase>

        <ComponentShowcase
          title="HeaderCat"
          description="Centered page header with h1 + description."
        >
          <HeaderCat
            Title="Page title"
            Description="Short intro copy centered below the headline."
          />
        </ComponentShowcase>

        <ComponentShowcase
          title="ProjectCard"
          description="Sandbox / lab card grid pattern."
        >
          {projectCardDemo?.link && (
            <div className="max-w-sm">
              <ProjectCard
                image={projectCardDemo.image}
                title={projectCardDemo.title}
                description={projectCardDemo.subtitle}
                link={projectCardDemo.link}
              />
            </div>
          )}
        </ComponentShowcase>

        <ComponentShowcase
          title="NumberedItem"
          description="Numbered callout used in case study flows."
        >
          <NumberedItem
            number={1}
            title="Discovery"
            description="Research and alignment with stakeholders."
          />
        </ComponentShowcase>
      </div>
    </section>
  );
}
