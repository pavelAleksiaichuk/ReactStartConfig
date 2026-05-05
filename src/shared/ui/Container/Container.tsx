import type { ReactNode, ElementType } from 'react';
import { memo } from 'react';
import clsx from 'clsx';

import styles from './Container.module.scss';

type ContainerProps = {
  className?: string;
  tag?: ElementType;
  children: ReactNode;
}

export const Container = memo<ContainerProps>(({ className, tag: Tag="section", children, ...props }) => {
  return (
    <Tag
      className={clsx(styles.container, className)}
      {...props}
    >
      {children}
    </Tag>
  )
})
