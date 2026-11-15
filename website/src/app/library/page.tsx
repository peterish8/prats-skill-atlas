import type { Metadata } from "next";
import { Directory } from "../../App";
export const metadata: Metadata = { title: "Explore the library" };
export default function Library() {
  return <Directory />;
}
