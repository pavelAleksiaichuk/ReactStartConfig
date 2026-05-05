import { memo } from "react";
import clsx from "clsx";

import styles from "./BurgerButton.module.scss";

type Props = {
  isOpen?: boolean;
  onClick?: () => void;
  className?: string;
};

export const BurgerButton = memo(
  ({ isOpen, onClick, className }: Props) => {
    return (
      <button
        type="button"
        onClick={onClick}
        className={clsx(styles.button, className, {
          [styles.open]: isOpen,
        })}
        aria-label="Toggle menu"
        aria-expanded={isOpen}
      >
        <span />
      </button>
    );
  }
);
