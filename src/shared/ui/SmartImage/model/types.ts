export type ImageSource = {
  srcSet: string;
  type?: string;
  media?: string;
};

export type ImageProps = {
  boxClassName?: string;
  imgClassName?: string;
  src: string;
  srcSet?: string;
  alt: string;
  ariaHidden?: boolean;
  loading?: "lazy" | "eager";
  sources?: ImageSource[];
};
