import type { ButtonItem } from '../model/types';
import { memo } from 'react';
import clsx from 'clsx';

export const Button = memo<ButtonItem>(({ href, type = 'button', className, children }) => {
  const isLink = Boolean(href);

  const Component = isLink ? 'a' : 'button';

  return (
    <Component
      className={clsx('button', className)}
      {...(isLink ? { href } : { type })}
    >
      {children}
    </Component>
  )
});
