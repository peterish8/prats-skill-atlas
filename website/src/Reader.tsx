import type { ReactNode } from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { headingSlug, markdownHeadings } from "../scripts/catalog.mjs";
import type { Variant, Document } from "./App";
const repo = "https://github.com/peterish8/prats-skill-atlas";

function textFrom(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textFrom).join("");
  if (node && typeof node === "object" && "props" in node)
    return textFrom((node.props as { children?: ReactNode }).children);
  return "";
}

export default function Reader({
  document,
  variant,
  currentFile,
  navigateFile,
}: {
  document: Document;
  variant: Variant;
  currentFile: string;
  navigateFile: (file: string, hash?: string) => void;
}) {
  const headings = new Map(
    markdownHeadings(document.body).map((item) => [item.line, item.id]),
  );
  const heading =
    (level: 1 | 2 | 3) =>
    ({
      children,
      node,
    }: {
      children?: ReactNode;
      node?: { position?: { start: { line: number } } };
    }) => {
      const id =
        headings.get(node?.position?.start.line || 0) ||
        headingSlug(textFrom(children));
      if (level === 1)
        return (
          <h2 className="guide-title" id={id}>
            {children}
          </h2>
        );
      if (level === 2) return <h2 id={id}>{children}</h2>;
      return <h3 id={id}>{children}</h3>;
    };
  const sourceDir = variant.source.replace(/SKILL\.md$/, "");
  const resolve = (href: string) =>
    new URL(href, `https://package.local/${currentFile}`);
  return (
    <div className="markdown-body">
      <Markdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: heading(1),
          h2: heading(2),
          h3: heading(3),
          a: ({ href = "", children }) => {
            if (href.startsWith("#")) return <a href={href}>{children}</a>;
            if (/^(https?:|mailto:)/i.test(href))
              return (
                <a href={href} target="_blank" rel="noreferrer">
                  {children}
                </a>
              );
            const resolved = resolve(href);
            const file = decodeURIComponent(resolved.pathname.slice(1));
            if (variant.files.some((f) => f.path === file && f.document))
              return (
                <a
                  href={`?file=${encodeURIComponent(file)}${resolved.hash}`}
                  onClick={(event) => {
                    event.preventDefault();
                    navigateFile(file, resolved.hash);
                  }}
                >
                  {children}
                </a>
              );
            return (
              <a
                href={`${repo}/blob/main/${sourceDir}${file}${resolved.hash}`}
                target="_blank"
                rel="noreferrer"
              >
                {children}
              </a>
            );
          },
          img: ({ src: rawSrc, alt = "" }) => {
            const src = typeof rawSrc === "string" ? rawSrc : "";
            return (
              <img
                loading="lazy"
                alt={alt}
                src={
                  /^https?:/i.test(src)
                    ? src
                    : `https://raw.githubusercontent.com/peterish8/prats-skill-atlas/main/${sourceDir}${resolve(src).pathname.slice(1)}`
                }
              />
            );
          },
        }}
      >
        {document.body}
      </Markdown>
    </div>
  );
}
