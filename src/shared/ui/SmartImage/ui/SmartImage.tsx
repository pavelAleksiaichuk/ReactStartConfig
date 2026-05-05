import type { ImageProps } from "../model/types";
import { memo } from "react";
import clsx from "clsx";

import styles from "./SmartImage.module.scss";

export const SmartImage = memo(
  ({
    boxClassName,
    imgClassName,
    src,
    srcSet,
    alt = "",
    ariaHidden,
    loading = "lazy",
    sources,
  }: ImageProps) => {
    const wrapperClass = clsx(styles.imgBox, boxClassName);

    const img = (
      <img
        className={clsx(styles.img, imgClassName)}
        src={src}
        srcSet={srcSet}
        alt={alt}
        aria-hidden={ariaHidden ? true : undefined}
        loading={loading}
      />
    );

    if (sources?.length) {
      return (
        <picture className={wrapperClass}>
          {sources.map((source, i) => (
            <source key={i} {...source} type="image/webp" />
          ))}
          {img}
        </picture>
      );
    }

    return <div className={wrapperClass}>{img}</div>;
  }
);
