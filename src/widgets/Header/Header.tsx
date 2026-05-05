import { memo, useState, useEffect } from "react";
import clsx from "clsx";

import { useIsMobile } from "@/shared/hooks";

import Container from "@/shared/ui/Container";
import BurgerButton from "@/shared/ui/BurgerButton";

import { headerMenuItems } from "./config/menuItems";

import styles from "./Header.module.scss";

export const Header = memo(() => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isMobile = useIsMobile();

  const isMenuVisible = isMobile && isMenuOpen;

  const path = window.location.pathname;

  const normalize = (p: string) =>
    p === "/" ? "/index.html" : p;

  const isActive = (href: string) => {
    return normalize(path) === href;
  };

  useEffect(() => {
    if (isMenuVisible) {
      document.body.classList.add("is-lock");
    } else {
      document.body.classList.remove("is-lock");
    }

    return () => {
      document.body.classList.remove("is-lock");
    };
  }, [isMenuVisible]);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleEsc);

    return () => {
      document.removeEventListener("keydown", handleEsc);
    };
  }, [isMenuOpen]);

  return (
    <header className={styles.header}>
      <Container className={styles.container} tag="div">
        <a className={styles.logo} href="/index.html">
          MySite
        </a>

        <nav
          aria-hidden={!isMenuVisible && isMobile}
          className={clsx(styles.nav, {
            [styles["is-active"]]: isMenuVisible,
          })}
        >
          <ul className={styles.menu}>
            {headerMenuItems.map(({ slug, page, href }) => {
              const active = isActive(href);

              return (
                <li key={slug}>
                  <a
                    href={href}
                    onClick={() => setIsMenuOpen(false)}
                    className={clsx(styles.link, active && styles.active)}
                  >
                    {page}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {isMobile && (
          <BurgerButton
            className={styles.burgerButton}
            isOpen={isMenuVisible}
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={isMenuVisible}
          />
        )}
      </Container>
    </header>
  );
});
