"use client";
import {
  Section,
  SectionHeader,
  SectionBadge,
  SectionTitle,
  SectionSubtitle,
  ProjectsGrid,
  ProjectCard,
  ProjectPreview,
  FrameTag,
  ProjectHeader,
  ProjectTitle,
  ProjectSubtitle,
  ProjectDescription,
  TagContainer,
  Tag,
} from "./workStyle";

const Work = () => {
  interface Project {
    id: string;
    title: string;
    subtitle: string;
    description: string;
    tags: string[];
    link: string;
  }
  const projects: Project[] = [
    {
      id: "CHAPTER 01",
      title: "STREAM CENTRAL",
      subtitle: "API-Driven Entertainment Hub",
      description:
        "A high-octane media platform fetching real-time show and movie data with zero loading latency.",
      tags: ["React", "API Integration", "CSS3"],
      link: "https://github.com/NekoBeast",
    },
    {
      id: "CHAPTER 02",
      title: "PERSONAL DOMAIN",
      subtitle: "Custom Portfolio Engine",
      description:
        "An interactive web space designed with custom layout architecture to showcase code & design paths.",
      tags: ["Next.js", "Tailwind CSS", "JavaScript"],
      link: "https://github.com/NekoBeast",
    },
  ];
  return (
    <Section id="work">
      <SectionHeader>
        <div>
          <SectionBadge>ARCHIVES</SectionBadge>
          <SectionTitle>FEATURED CHAPTERS</SectionTitle>
        </div>
        <SectionSubtitle>
          ACTION-PACKED WEB APPLICATIONS AND UI EXPERIMENTS.
        </SectionSubtitle>
      </SectionHeader>

      <ProjectsGrid>
        {projects.map((proj, idx) => (
          <ProjectCard key={idx}>
            <div>
              <ProjectPreview>
                <FrameTag>PROJECT PREVIEW IMAGE</FrameTag>
              </ProjectPreview>

              <ProjectHeader>
                <SectionBadge>{proj.id}</SectionBadge>
                <a
                  href={proj.link}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    fontWeight: 900,
                    fontSize: "0.75rem",
                    color: "inherit",
                  }}
                >
                  VIEW SOURCE ↗
                </a>
              </ProjectHeader>

              <ProjectTitle>{proj.title}</ProjectTitle>
              <ProjectSubtitle>{proj.subtitle}</ProjectSubtitle>
              <ProjectDescription>{proj.description}</ProjectDescription>
            </div>

            <TagContainer>
              {proj.tags.map((tag, tIdx) => (
                <Tag key={tIdx}>#{tag}</Tag>
              ))}
            </TagContainer>
          </ProjectCard>
        ))}
      </ProjectsGrid>
    </Section>
  );
};
export default Work;
