
"use client";
import {
    Section,
      SectionBadge,
  StatsGrid,
  MainColumn,
  SideColumn,
  ColumnTitle,
  InfoCard,
  CardHeader,
  List,
  SkillBadge,
} from "./statStyle";
const Stats = () => {

  const skills: string[] = [
    "React",
    "Next.js",
    "JavaScript",
    "HTML5",
    "CSS3",
    "Git",
    "GitHub",
  ];

  return (
    <Section id="stats">
      <StatsGrid>
        <MainColumn>
          <ColumnTitle>CURRENT ARC: PAGODA LABS</ColumnTitle>

          <InfoCard>
            <CardHeader>
              <div>
                <h3
                  style={{
                    fontSize: "1.25rem",
                    fontWeight: 900,
                    textTransform: "uppercase",
                    margin: 0,
                  }}
                >
                  WEB DEVELOPMENT INTERN
                </h3>
                <p
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    color: "#475569",
                    margin: 0,
                  }}
                >
                  PAGODA LABS • KATHMANDU, NEPAL
                </p>
              </div>
              <SectionBadge>2024 - PRESENT</SectionBadge>
            </CardHeader>

            <List>
              <li>
                Translating wireframe concepts into fully functional, responsive
                client interfaces.
              </li>
              <li>
                Collaborating in daily agile stand-ups for sprint planning and
                feature improvements.
              </li>
              <li>
                Debugging critical UI issues to increase speed and user
                retention.
              </li>
            </List>
          </InfoCard>

          <InfoCard>
            <SectionBadge>ACADEMICS</SectionBadge>
            <h3
              style={{
                fontSize: "1.125rem",
                fontWeight: 900,
                textTransform: "uppercase",
                marginTop: "0.25rem",
                marginBottom: 0,
              }}
            >
              BACHELOR OF INFORMATION TECHNOLOGY (BIT)
            </h3>
            <p
              style={{
                fontSize: "0.75rem",
                fontWeight: 700,
                color: "#475569",
                margin: 0,
              }}
            >
              TEXAS INTERNATIONAL COLLEGE • GOKARNESHWOR
            </p>
          </InfoCard>
        </MainColumn>

        <SideColumn>
          <ColumnTitle>TECH STACK</ColumnTitle>

          <InfoCard
            style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
          >
            <div>
              <SectionBadge
                style={{ display: "inline-block", marginBottom: "0.5rem" }}
              >
                Primary Arsenal
              </SectionBadge>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {skills.map((skill, i) => (
                  <SkillBadge key={i}>{skill}</SkillBadge>
                ))}
              </div>
            </div>

            <div style={{ paddingTop: "1rem", borderTop: "2px solid #000000" }}>
              <SectionBadge
                style={{ display: "inline-block", marginBottom: "0.5rem" }}
              >
                Side Interests
              </SectionBadge>
              <p style={{ fontSize: "0.75rem", fontWeight: 700, margin: 0 }}>
                AI LEARNING & INTERNET OF THINGS (IOT) DEVELOPMENT
              </p>
            </div>
          </InfoCard>
        </SideColumn>
      </StatsGrid>
    </Section>
  );
};

export default Stats