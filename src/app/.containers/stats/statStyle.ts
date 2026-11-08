import styled from "styled-components";

export const Section = styled.section<{ maxwidth?: string }>`
  position: relative;
  z-index: 10;
  max-width: ${(props) => props.maxwidth || "72rem"};
  margin-left: auto;
  margin-right: auto;
  padding: 4rem 1.5rem 5rem 1.5rem;
  border-bottom: 4px solid #000000;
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
