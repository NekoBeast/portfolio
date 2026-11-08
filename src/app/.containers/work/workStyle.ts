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

export const FrameTag = styled.div`
  border: 2px solid #000000;
  background-color: #ffffff;
  padding: 0.5rem 1rem;
  font-weight: 900;
  text-transform: uppercase;
  font-size: 0.75rem;
  z-index: 10;
  box-shadow: 3px 3px 0 0 #000000;
`;
export const SectionHeader = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 3rem;
  border-bottom: 4px solid #000000;
  padding-bottom: 1rem;

  @media (min-width: 768px) {
    flex-direction: row;
    align-items: flex-end;
    justify-content: space-between;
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

export const SectionTitle = styled.h2`
  font-size: 2.25rem;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: -0.05em;
  margin-top: 0.5rem;
  margin-bottom: 0;

  @media (min-width: 640px) {
    font-size: 3rem;
  }
`;

export const SectionSubtitle = styled.p`
  font-weight: 700;
  font-size: 0.875rem;
  color: #475569;
  max-width: 20rem;
  margin-top: 0.5rem;

  @media (min-width: 768px) {
    margin-top: 0;
  }
`;

export const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.5rem;

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;
export const ImageContainer = styled.div<{ bgimage?: string }>`
  aspect-ratio: 4 / 5;
  /* background-color: #f1f5f9; */
  border: 2px solid #000000;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  text-align: center;
  position: relative;
  overflow: hidden;
  ${(props) => props.bgimage && `background-image: url(${props.bgimage});`}
  background-size:cover;
`;

export const ProjectCard = styled.div`
  border: 4px solid #000000;
  padding: 1.5rem;
  background-color: #ffffff;
  box-shadow: 10px 10px 0 0 #000000;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: transform 150ms ease-in-out;

  &:hover {
    transform: translateY(-4px);
  }
`;

export const ProjectPreview = styled.div`
  aspect-ratio: 16 / 9;
  background-color: #f1f5f9;
  border: 2px solid #000000;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
`;

export const ProjectHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
`;

export const ProjectTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: -0.025em;
  margin: 0;
`;

export const ProjectSubtitle = styled.p`
  font-size: 0.75rem;
  font-weight: 700;
  color: #64748b;
  text-transform: uppercase;
  margin-bottom: 1rem;
  margin-top: 0;
`;

export const ProjectDescription = styled.p`
  font-weight: 700;
  font-size: 0.875rem;
  line-height: 1.625;
  margin-bottom: 1.5rem;
`;

export const TagContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  padding-top: 1rem;
  border-top: 2px solid #000000;
`;

export const Tag = styled.span`
  border: 2px solid #000000;
  padding: 0.125rem 0.5rem;
  font-size: 0.75rem;
  font-weight: 900;
  text-transform: uppercase;
`;
