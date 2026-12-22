import Image from "next/image";

/** The same six parts appear on the cover and next to their lessons in the course. */
export function ModuleArt({ id }: { id: string }) {
  return (
    <Image
      src={`/workbench/${id}.webp`}
      alt=""
      width={1000}
      height={740}
      unoptimized
      style={{ width: "100%", height: "auto" }}
    />
  );
}
