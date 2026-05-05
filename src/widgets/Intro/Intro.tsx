import { memo } from 'react';

import { useIsMobile, useIsDesktopL } from "@/shared/hooks";

import Container from "@/shared/ui/Container";
import Button from '@/shared/ui/Button';
import SmartImage from '@/shared/ui/SmartImage';

import img1 from "@/assets/images/Intro/test.jpg";
import img2 from "@/assets/images/Intro/test2.png";

import styles from "./Intro.module.scss";

const titleId = "Intro title id";

export const Intro = memo(() => {
  const isMobile = useIsMobile();
  const isDesktopL = useIsDesktopL();

  return (
    <>
      <Container>
        <h1>Home</h1>
      </Container>
      <Container aria-labelledby={titleId}>
        <h2 className={styles.title} id={titleId}>Section title</h2>
        <p>Content</p>
        <p>
          {isMobile ? "isMobile" : null}
          {isDesktopL ? "isDesktopL" : null}
        </p>
        <Button></Button>
        <SmartImage
          src={img1}
          srcSet={img1}
          alt=""
          ariaHidden
          sources={[
            {
              srcSet: img2,
              media: "(min-width: 1024px)",
            },
          ]}
        />
      </Container>
    </>
  );
});
