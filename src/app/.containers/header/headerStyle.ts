import styled, { createGlobalStyle } from "styled-components";

export const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: 50;
  background-color: #ffffff;
  border-bottom: 4px solid #000000;
  padding: 1rem 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 4px 0 0 #000000;
`;
export const Logo = styled.a`
  font-size: 1.5rem;
  font-weight: 900;
  letter-spacing: -0.05em;
  text-transform: uppercase;
  font-style: italic;
  border: 2px solid #000000;
  padding: 0.25rem 0.75rem;
  background-color: #000000;
  color: #ffffff;
  transform: rotate(-1deg);
  transition: transform 150ms ease-in-out;
  text-decoration: none;

  &:hover {
    transform: rotate(0deg);
  }
`;

export const DesktopNav = styled.nav`
  display: none;
  gap: 1.5rem;
  font-weight: 800;
  font-size: 0.875rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;

  @media (min-width: 768px) {
    display: flex;
  }
`;
export const NavLink = styled.a`
  color: inherit;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
    text-decoration-thickness: 4px;
  }
`;

export const MenuButton = styled.button`
  font-weight: 900;
  font-size: 1.25rem;
  border: 2px solid #000000;
  padding: 0.25rem 0.5rem;
  background: transparent;
  cursor: pointer;

  @media (min-width: 768px) {
    display: none;
  }
`;

export const MobileNav = styled.div`
  border-bottom: 4px solid #000000;
  background-color: #ffffff;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  font-weight: 900;
  text-transform: uppercase;
  font-size: 1.125rem;

  @media (min-width: 768px) {
    display: none;
  }

  a {
    color: inherit;
    text-decoration: none;
  }
`;