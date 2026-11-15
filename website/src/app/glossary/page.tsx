import type { Metadata } from "next";
import { Directory } from "../../App";
export const metadata: Metadata = { title: "A–Z glossary" };
export default function Glossary() {
  return <Directory glossary />;
}
