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

export const HeroGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  align-items: center;

  @media (min-width: 1024px) {
    grid-template-columns: repeat(12, minmax(0, 1fr));
  }
`;

export const HeroTextColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;

  @media (min-width: 1024px) {
    grid-column: span 7 / span 7;
  }
`;

export const IssueBadge = styled.div`
  display: inline-block;
  border: 2px solid #000000;
  background-color: #000000;
  color: #ffffff;
  padding: 0.25rem 0.75rem;
  font-size: 0.75rem;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  width: fit-content;
`;

export const HeroTitle = styled.h1`
  font-size: 3rem;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: -0.05em;
  line-height: 1;
  font-style: italic;

  @media (min-width: 640px) {
    font-size: 4.5rem;
  }

  span {
    background-color: #000000;
    color: #ffffff;
    padding-left: 0.5rem;
    padding-right: 0.5rem;
  }
`;

export const SpeechBubble = styled.div`
  position: relative;
  border: 4px solid #000000;
  padding: 1.5rem;
  background-color: #ffffff;
  box-shadow: 8px 8px 0 0 #000000;

  p {
    font-size: 1rem;
    font-weight: 700;
    line-height: 1.375;
    margin: 0;

    @media (min-width: 640px) {
      font-size: 1.125rem;
    }
  }

  &::after {
    content: "";
    position: absolute;
    bottom: -16px;
    left: 2rem;
    width: 0;
    height: 0;
    border-left: 16px solid transparent;
    border-right: 16px solid transparent;
    border-top: 16px solid #000000;
  }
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

export const HeroImageColumn = styled.div`
  position: relative;

  @media (min-width: 1024px) {
    grid-column: span 5 / span 5;
  }
`;

export const ComicFrame = styled.div`
  border: 4px solid #000000;
  padding: 0.75rem;
  background-color: #ffffff;
  box-shadow: 12px 12px 0 0 #000000;
  transform: rotate(1deg);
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

export const SpeedLines = styled.div`
  position: absolute;
  inset: 0;
  opacity: 0.2;
  pointer-events: none;
  /* background-image: repeating-conic-gradient(#000000 0% 5%, transparent 5% 10%); */
`;
export const FrameFooter = styled.div`
  text-align: right;
  font-size: 0.75rem;
  font-weight: 900;
  text-transform: uppercase;
  margin-top: 0.5rem;
  letter-spacing: 0.1em;
`;