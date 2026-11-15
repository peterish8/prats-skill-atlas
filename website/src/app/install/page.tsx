import type { Metadata } from "next";
import { Install } from "../../App";
export const metadata: Metadata = { title: "How to install" };
export default function InstallPage() {
  return <Install />;
}
