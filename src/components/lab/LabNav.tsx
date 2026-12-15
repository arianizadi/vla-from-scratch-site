import { SectionJump } from "@/figures/kit/SectionJump";
import type { SectionInfo } from "./shared";

export function LabSidebar({ sections }: { sections: SectionInfo[] }) {
  return (
    <SectionJump
      label="Lab index"
      items={[
        { id: "pickup-results", title: "Picking up an object" },
        { id: "pruning-results", title: "Pruning a plant" },
        { id: "methods", title: "How we measured" },
        ...sections,
      ]}
    />
  );
}
