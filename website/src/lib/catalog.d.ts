// Public types for the shared build-time and browser catalog utilities.
declare module "*.mjs" {
  export type WorldPose = { yaw: number; pitch: number; zoom: number };
  export type WorldPoint = { x: number; y: number; z: number };
  export type ProjectedPoint = {
    x: number;
    y: number;
    depth: number;
    scale: number;
    name?: string;
  };
  export function spherePoint(index: number, count: number): WorldPoint;
  export function clampZoom(value: number): number;
  export function elevatedArc(
    from: WorldPoint,
    to: WorldPoint,
    steps?: number,
  ): WorldPoint[];
  export function projectPoint(
    point: WorldPoint,
    pose: WorldPose,
    width: number,
    height: number,
  ): ProjectedPoint;
  export function hitTest<T extends ProjectedPoint>(
    points: T[],
    x: number,
    y: number,
    radius?: number,
  ): T | undefined;
  export const runtimeOrder: string[];
  export const brandDomains: Record<string, string>;
  export function skillArt(name: string): {
    brand: string | null;
    glyph: string | null;
    angle: number;
    tint: number;
  };
  export const categoryInfo: Record<string, [string, string, string]>;
  export function humanize(value: string): string;
  export function normalize(value: string): string;
  export function headingSlug(value: string): string;
  export function markdownHeadings(
    value: string,
  ): { text: string; level: number; line: number; id: string }[];
  export function filterSkills<
    T extends {
      name: string;
      description: string;
      category: string;
      subcategory: string;
      presentIn: string[];
    },
  >(
    skills: T[],
    filters?: {
      query?: string;
      category?: string;
      subcategory?: string;
      runtime?: string;
      letter?: string;
    },
  ): T[];
}
