import test from "node:test";
import assert from "node:assert/strict";
import {
  spherePoint,
  projectPoint,
  clampZoom,
  hitTest,
  elevatedArc,
} from "../scripts/world-math.mjs";

test("every catalog-sized point lies on the sphere with finite coordinates", () => {
  for (let i = 0; i < 558; i++) {
    const p = spherePoint(i, 558);
    assert.ok(Math.abs(Math.hypot(p.x, p.y, p.z) - 1) < 1e-10);
  }
  assert.ok(Number.isFinite(spherePoint(0, 1).x));
});
test("rotation changes depth and projects a complete revolution back to its origin", () => {
  const p = { x: 1, y: 0, z: 0 };
  const start = projectPoint(p, { yaw: 0, pitch: 0, zoom: 1 }, 800, 600);
  const end = projectPoint(
    p,
    { yaw: Math.PI * 2, pitch: 0, zoom: 1 },
    800,
    600,
  );
  const quarter = projectPoint(
    p,
    { yaw: Math.PI / 2, pitch: 0, zoom: 1 },
    800,
    600,
  );
  assert.ok(Math.abs(start.x - end.x) < 1e-8);
  assert.ok(Math.abs(quarter.x - 400) < 1e-8);
  assert.ok(quarter.depth < start.depth);
});
test("zoom stays bounded and perspective remains finite on small screens", () => {
  assert.equal(clampZoom(Infinity), 1);
  assert.equal(clampZoom(20), 1.65);
  assert.equal(clampZoom(-20), 0.65);
  for (let i = 0; i < 100; i++) {
    const p = projectPoint(
      spherePoint(i, 100),
      { yaw: 1, pitch: 0.5, zoom: 99 },
      320,
      380,
    );
    assert.ok(Object.values(p).every(Number.isFinite));
  }
});
test("picking prefers the visible front point and ignores the rear hemisphere", () => {
  const front = { name: "front", x: 40, y: 50, depth: 0.8, scale: 1.3 };
  const back = { name: "back", x: 40, y: 50, depth: -0.8, scale: 0.8 };
  assert.equal(hitTest([back, front], 41, 51)?.name, "front");
  assert.equal(hitTest([back], 41, 51), undefined);
  assert.equal(hitTest([front], 200, 200), undefined);
  assert.equal(hitTest([{ ...front, depth: 0.2 }], 41, 51), undefined);
});

test("folder arcs meet their endpoints and rise above the globe surface", () => {
  const from = { x: 1, y: 0, z: 0 },
    to = { x: 0, y: 1, z: 0 };
  const arc = elevatedArc(from, to);
  assert.deepEqual(arc[0], from);
  assert.ok(
    Math.hypot(arc.at(-1).x - to.x, arc.at(-1).y - to.y, arc.at(-1).z - to.z) <
      1e-10,
  );
  assert.ok(Math.hypot(arc[20].x, arc[20].y, arc[20].z) > 1.1);
});
