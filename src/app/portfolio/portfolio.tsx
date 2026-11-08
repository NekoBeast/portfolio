"use client";

import HeaderPage from "../.containers/header/header";
import Hero from "../.containers/hero/hero";
import Work from "../.containers/work/work";
import Stats from "../.containers/stats/stats";
import Contact from "../.containers/contact/contact"
import {
  GlobalStyle,
  Container,
  BackgroundPattern,
  Footer,
} from "./proStyle";

export default function Portfolio() {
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
      <Stats />
      {/* Contact / Action Callout */}
      <Contact/>
      {/* Footer */}
      <Footer>© SUSHIL RAI • KATHMANDU, NEPAL</Footer>
    </Container>
  );
}
