import type { Metadata } from "next";
import { SkillWorld } from "../../SkillWorld";

export const metadata: Metadata = {
  title: "The skill world · Experimental",
  description:
    "A different perspective on the Atlas. Rotate, zoom, and explore the complete collection in an interactive 3D skill world.",
};

export default function Experimental() {
  return <SkillWorld />;
}
