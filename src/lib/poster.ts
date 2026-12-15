import { getImageProps } from "next/image";

/** Video posters have no srcset. Use the image optimizer's 2x source for a phone-sized player. */
export function poster(name: string): string {
  return getImageProps({ src: `/video/${name}.jpg`, width: 384, height: 216, alt: "" }).props.src;
}
