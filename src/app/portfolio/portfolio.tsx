"use client";

import HeaderPage from "../.containers/header/header";
import Hero from "../.containers/hero/hero";
import Work from "../.containers/work/work";
import {
  GlobalStyle,
  Container,
  BackgroundPattern,
  Section,
  ButtonGroup,
  PrimaryButton,
  SecondaryButton,
  SectionBadge,
  StatsGrid,
  MainColumn,
  SideColumn,
  ColumnTitle,
  InfoCard,
  CardHeader,
  List,
  SkillBadge,
  ContactCard,
  ContactBadge,
  ContactTitle,
  Footer,
} from "./proStyle";



export default function Portfolio() {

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
    <Container>
      <GlobalStyle />
      <BackgroundPattern />
      {/* Top Bar / Comic Header */}
      <HeaderPage />
      {/*mid Comic Hero */}
      <Hero />
      {/* Chapters / Featured Projects */}
      <Work />
      {/* Experience & Stats (Power Levels) */}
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
                  Translating wireframe concepts into fully functional,
                  responsive client interfaces.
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
                <div
                  style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}
                >
                  {skills.map((skill, i) => (
                    <SkillBadge key={i}>{skill}</SkillBadge>
                  ))}
                </div>
              </div>

              <div
                style={{ paddingTop: "1rem", borderTop: "2px solid #000000" }}
              >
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
      {/* Contact / Action Callout */}
      <Section id="contact" maxwidth="56rem" style={{ textAlign: "center" }}>
        <ContactCard>
          <ContactBadge>SEND A SIGNAL</ContactBadge>

          <ContactTitle>TO BE CONTINUED...</ContactTitle>
          <p
            style={{
              fontWeight: 700,
              fontSize: "0.875rem",
              maxWidth: "28rem",
              margin: "0 auto 2rem auto",
              textTransform: "uppercase",
            }}
          >
            HAVE A PROJECT, COLLABORATION, OR QUESTION? HIT MY INBOX!
          </p>

          <ButtonGroup style={{ justifyContent: "center" }}>
            <PrimaryButton href="mailto:snarutorai@gmail.com">
              snarutorai@gmail.com
            </PrimaryButton>
            <SecondaryButton href="tel:9716093439">
              +977 9716093439
            </SecondaryButton>
          </ButtonGroup>
        </ContactCard>
      </Section>
      {/* Footer */}
      <Footer>© SUSHIL RAI • KATHMANDU, NEPAL</Footer>
    </Container>
  );
}
