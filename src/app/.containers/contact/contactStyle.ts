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
