import { memo } from 'react';

import Container from '@/shared/ui/Container';

import styles from "./Footer.module.scss";

export const Footer = memo(() => {
  return (
    <footer className={styles.footer}>
      <Container>Footer</Container>
    </footer>
  );
});
