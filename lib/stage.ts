// The brain lives in the layout and outlives page changes; pages only tell it what to look at.
export type Lobe = "temporal" | "parietal" | "occipital" | "frontal" | "cerebellum";
export type Pose = "hero" | "layer" | "ways" | "close" | "about" | "form" | Lobe;

let pose: Pose = "hero";
const subs = new Set<(p: Pose) => void>();

export const getPose = () => pose;
export function setPose(next: Pose) {
  if (next === pose) return;
  pose = next;
  subs.forEach((f) => f(next));
}
export function onPose(f: (p: Pose) => void) {
  subs.add(f);
  return () => void subs.delete(f);
}
