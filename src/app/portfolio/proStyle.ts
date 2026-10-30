import styled, { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  ::selection {
    background-color: #000000;
    color: #ffffff;
  }
`;

export const Container = styled.div`
  min-height: 100vh;
  background-color: #ffffff;
  color: #000000;
  font-family:
    ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono",
    "Courier New", monospace;
  position: relative;
`;

export const BackgroundPattern = styled.div`
  position: fixed;
  inset: 0;
  pointer-events: none;
  opacity: 0.1;
  z-index: 0;
  background-image: radial-gradient(#000000 2px, transparent 2px);
  background-size: 16px 16px;
`;

export const Section = styled.section<{ maxwidth?: string }>`
  position: relative;
  z-index: 10;
  max-width: ${(props) => props.maxwidth || "72rem"};
  margin-left: auto;
  margin-right: auto;
  padding: 4rem 1.5rem 5rem 1.5rem;
  border-bottom: 4px solid #000000;
`;

export const ButtonGroup = styled.div`
  padding-top: 1rem;
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
`;

export const PrimaryButton = styled.a`
  border: 4px solid #000000;
  background-color: #000000;
  color: #ffffff;
  padding: 1rem 2rem;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  font-size: 0.875rem;
  box-shadow: 6px 6px 0 0 #c8c8c8;
  transition: all 150ms ease-in-out;
  text-decoration: none;

  &:hover {
    transform: translate(4px, 4px);
    box-shadow: 0 0 0 0 transparent;
  }
`;

export const SecondaryButton = styled.a`
  border: 4px solid #000000;
  background-color: #ffffff;
  color: #000000;
  padding: 1rem 2rem;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  font-size: 0.875rem;
  box-shadow: 6px 6px 0 0 #000000;
  transition: all 150ms ease-in-out;
  text-decoration: none;

  &:hover {
    transform: translate(4px, 4px);
    box-shadow: 0 0 0 0 transparent;
  }
`;
export const SectionBadge = styled.span`
  font-weight: 900;
  font-size: 0.75rem;
  text-transform: uppercase;
  background-color: #000000;
  color: #ffffff;
  padding: 0.25rem 0.5rem;
`;


export const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.5rem;

  @media (min-width: 1024px) {
    grid-template-columns: repeat(12, minmax(0, 1fr));
  }
`;

export const MainColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;

  @media (min-width: 1024px) {
    grid-column: span 7 / span 7;
  }
`;

export const SideColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;

  @media (min-width: 1024px) {
    grid-column: span 5 / span 5;
  }
`;

export const ColumnTitle = styled.h2`
  font-size: 1.875rem;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: -0.05em;
  border-bottom: 4px solid #000000;
  padding-bottom: 0.5rem;
  margin: 0;

  @media (min-width: 640px) {
    font-size: 2.25rem;
  }
`;

export const InfoCard = styled.div`
  border: 4px solid #000000;
  padding: 1.5rem;
  background-color: #ffffff;
  box-shadow: 8px 8px 0 0 #000000;
`;

export const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1rem;
  border-bottom: 2px solid #000000;
  padding-bottom: 0.5rem;
`;

export const List = styled.ul`
  margin: 0;
  padding-left: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  font-size: 0.875rem;
  font-weight: 700;
  list-style-type: disc;
`;

export const SkillBadge = styled.span`
  border: 2px solid #000000;
  padding: 0.25rem 0.75rem;
  font-weight: 900;
  font-size: 0.75rem;
  text-transform: uppercase;
  box-shadow: 2px 2px 0 0 #000000;
`;

export const ContactCard = styled.div`
  border: 4px solid #000000;
  padding: 2rem;
  background-color: #ffffff;
  box-shadow: 12px 12px 0 0 #000000;
  position: relative;
  text-align: center;

  @media (min-width: 640px) {
    padding: 3rem;
  }
`;

export const ContactBadge = styled.div`
  position: absolute;
  top: -1.25rem;
  left: 50%;
  transform: translateX(-50%);
  border: 2px solid #000000;
  background-color: #000000;
  color: #ffffff;
  padding: 0.25rem 1rem;
  font-size: 0.75rem;
  font-weight: 900;
  text-transform: uppercase;
`;

export const ContactTitle = styled.h2`
  font-size: 2.25rem;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: -0.05em;
  margin-bottom: 1rem;
  font-style: italic;

  @media (min-width: 640px) {
    font-size: 3.75rem;
  }
`;

export const Footer = styled.footer`
  border-top: 4px solid #000000;
  padding: 1.5rem 0;
  text-align: center;
  font-weight: 900;
  font-size: 0.75rem;
  text-transform: uppercase;
  background-color: #ffffff;
`;
