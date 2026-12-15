import Image from "next/image";

/** The same six parts appear on the cover and next to their lessons in the course. */
export function ModuleArt({ id }: { id: string }) {
  return (
    <Image
      src={`/workbench/${id}.webp`}
      alt=""
      width={480}
      height={355}
      sizes="(max-width: 580px) 29vw, (max-width: 900px) 30vw, (min-width: 1360px) 270px, 20vw"
      style={{ width: "100%", height: "auto" }}
    />
  );
}
