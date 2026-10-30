"use client";
import meow from "./meow.jpg";

import {
  Section,
  HeroGrid,
  HeroTextColumn,
  IssueBadge,
  HeroTitle,
  SpeechBubble,
  ButtonGroup,
  PrimaryButton,
  SecondaryButton,
  HeroImageColumn,
  ComicFrame,
  ImageContainer,
  SpeedLines,
  FrameFooter,
} from "./heroStyle";
const Hero = () => {
  return (
    //    {/* Hero / Cover Panel */}
    <Section id="hero">
      <HeroGrid>
        <HeroTextColumn>
          <IssueBadge>Issue #01 • Kathmandu, Nepal</IssueBadge>

          <HeroTitle>
            FRONTEND <br />
            <span>DEVELOPER</span>
          </HeroTitle>

          <SpeechBubble>
            <p>
              "I craft web applications with tight responsive architecture!
              Currently pushing front-end code at Pagoda Labs & exploring AI/IoT
              frontiers!"
            </p>
          </SpeechBubble>

          <ButtonGroup>
            <PrimaryButton href="#work">Read Stories (Work)</PrimaryButton>
            <SecondaryButton
              href="https://github.com/NekoBeast"
              target="_blank"
              rel="noreferrer"
            >
              GitHub Profile
            </SecondaryButton>
          </ButtonGroup>
        </HeroTextColumn>

        <HeroImageColumn>
          <ComicFrame>
            <ImageContainer
              bgimage={typeof meow === "string" ? meow : meow.src}
            >
              <SpeedLines />
            </ImageContainer>
            <FrameFooter>FIG 1.0 — SUSHIL RAI</FrameFooter>
          </ComicFrame>
        </HeroImageColumn>
      </HeroGrid>
    </Section>
  );
};

export default Hero
