// Unit-sphere coordinates and perspective projection shared by the scene and tests.
export function spherePoint(index, count) {
  const y = count <= 1 ? 0 : 1 - (2 * index) / (count - 1);
  const ring = Math.sqrt(Math.max(0, 1 - y * y));
  const angle = index * Math.PI * (3 - Math.sqrt(5));
  return { x: Math.cos(angle) * ring, y, z: Math.sin(angle) * ring };
}

export function clampZoom(value) {
  return Number.isFinite(value) ? Math.max(0.65, Math.min(1.65, value)) : 1;
}

export function projectPoint(point, pose, width, height) {
  const x = point.x * Math.cos(pose.yaw) + point.z * Math.sin(pose.yaw);
  const z = -point.x * Math.sin(pose.yaw) + point.z * Math.cos(pose.yaw);
  const y = point.y * Math.cos(pose.pitch) - z * Math.sin(pose.pitch);
  const depth = point.y * Math.sin(pose.pitch) + z * Math.cos(pose.pitch);
  const scale = 3.2 / (3.2 - depth);
  const radius = Math.min(width * 0.36, height * 0.34) * clampZoom(pose.zoom);
  return {
    x: width / 2 + x * radius * scale,
    y: height / 2 + y * radius * scale,
    depth,
    scale,
  };
}

export function hitTest(points, x, y, radius = 14) {
  // The front-most eligible point wins when dots overlap.
  return points
    .filter(
      (p) =>
        p.depth > 1 / 3.2 && Math.hypot(p.x - x, p.y - y) <= radius * p.scale,
    )
    .sort((a, b) => b.depth - a.depth)[0];
}

export function elevatedArc(from, to, steps = 40) {
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    const x = from.x * (1 - t) + to.x * t;
    const y = from.y * (1 - t) + to.y * t;
    const z = from.z * (1 - t) + to.z * t;
    const scale =
      (1 + Math.sin(t * Math.PI) * 0.12) / (Math.hypot(x, y, z) || 1);
    return { x: x * scale, y: y * scale, z: z * scale };
  });
}
