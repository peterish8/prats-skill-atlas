import type { Metadata } from "next";
import fs from "node:fs/promises";
import path from "node:path";
import { notFound } from "next/navigation";
import data from "../../../generated/catalog.json";
import { SkillDetail, type Detail, type Document } from "../../../App";

export const dynamicParams = false;
export function generateStaticParams() {
  return data.skills.map((skill) => ({ name: skill.name }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ name: string }>;
}): Promise<Metadata> {
  const { name } = await params;
  const skill = data.skills.find((entry) => entry.name === name);
  if (!skill) notFound();
  return { title: skill.name, description: skill.description.slice(0, 170) };
}
export default async function SkillPage({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const { name } = await params;
  const skill = data.skills.find((entry) => entry.name === name);
  if (!skill) notFound();
  const detail: Detail = JSON.parse(
    await fs.readFile(
      path.join(process.cwd(), "public", "data", `${name}.json`),
      "utf8",
    ),
  );
  const initialDocument: Document = JSON.parse(
    await fs.readFile(
      path.join(
        process.cwd(),
        "public",
        detail.variants[skill.defaultRuntime].document,
      ),
      "utf8",
    ),
  );
  return (
    <SkillDetail
      name={name}
      initialDetail={detail}
      initialDocument={initialDocument}
    />
  );
}
