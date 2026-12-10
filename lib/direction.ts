export type Edge = "top" | "right" | "bottom" | "left";

/** Which edge of the box the pointer came in through. */
export function edgeFromPointer(point: { clientX: number; clientY: number }, rect: DOMRect): Edge {
  const x = point.clientX - rect.left - rect.width / 2;
  const y = point.clientY - rect.top - rect.height / 2;
  if (Math.abs(y) >= Math.abs(x)) return y < 0 ? "top" : "bottom";
  return x < 0 ? "left" : "right";
}

export const OPPOSITE: Record<Edge, Edge> = {
  top: "bottom",
  bottom: "top",
  left: "right",
  right: "left",
};

/** Clip paths for a wipe that starts at an edge and ends at its opposite. */
export const HIDDEN_AT: Record<Edge, string> = {
  top: "inset(0% 0% 100% 0%)",
  bottom: "inset(100% 0% 0% 0%)",
  left: "inset(0% 100% 0% 0%)",
  right: "inset(0% 0% 0% 100%)",
};

export const REVEALED = "inset(0% 0% 0% 0%)";

export const DIRECTION_EASE = [0.22, 1, 0.36, 1] as const;
