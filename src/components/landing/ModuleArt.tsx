import Image from "next/image";

/** The same six parts appear on the cover and next to their lessons in the course. */
export function ModuleArt({ id }: { id: string }) {
  const base = `/workbench/${id}`;
  return (
    <picture style={{ display: "contents" }}>
      <source
        srcSet={`${base}-400.webp 400w, ${base}-600.webp 600w, ${base}.webp 1000w`}
        sizes="auto, (max-width: 580px) 29vw, (max-width: 899px) 32vw, (min-width: 1360px) 270px, 20vw"
      />
      <Image
        src={`${base}.webp`}
        alt=""
        width={1000}
        height={740}
        unoptimized
        style={{ width: "100%", height: "auto" }}
      />
    </picture>
  );
}
