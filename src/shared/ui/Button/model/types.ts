import type { ReactNode } from 'react'

export type ButtonItem = {
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  children?: ReactNode;
};
