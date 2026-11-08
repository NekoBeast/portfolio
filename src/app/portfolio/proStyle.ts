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
export const Footer = styled.footer`
  border-top: 4px solid #000000;
  padding: 1.5rem 0;
  text-align: center;
  font-weight: 900;
  font-size: 0.75rem;
  text-transform: uppercase;
  background-color: #ffffff;
`;
