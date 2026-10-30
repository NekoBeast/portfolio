"use client";

import { useState } from "react";
import {
  Header,
  Logo,
  DesktopNav,
  NavLink,
  MenuButton,
  MobileNav,
} from "./headerStyle";

const HeaderPage = () => {
    const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  return (
    <>
      <Header>
        <Logo href="#">SUSHIL RAI // DEV</Logo>

        <DesktopNav>
          <NavLink href="#hero">Origin</NavLink>
          <NavLink href="#work">Chapters (Work)</NavLink>
          <NavLink href="#stats">Power Levels</NavLink>
          <NavLink href="#contact">Signal</NavLink>
        </DesktopNav>

        <MenuButton onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? "CLOSE" : "MENU"}
        </MenuButton>
      </Header>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <MobileNav>
          <a href="#hero" onClick={() => setIsMenuOpen(false)}>
            Origin
          </a>
          <a href="#work" onClick={() => setIsMenuOpen(false)}>
            Chapters (Work)
          </a>
          <a href="#stats" onClick={() => setIsMenuOpen(false)}>
            Power Levels
          </a>
          <a href="#contact" onClick={() => setIsMenuOpen(false)}>
            Signal
          </a>
        </MobileNav>
      )}
    </>
  )
}
export default HeaderPage