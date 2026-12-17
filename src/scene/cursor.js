var Df = 0;
export function Of(e) {
  Df = Math.max(0, Df + e);
  document.body.style.cursor = Df > 0 ? "pointer" : "";
}
export var kf = [0.57, 0.82];
export var Af = [-0.82, 0.57];
export var jf = [
  {
    at: [-0.93, -0.8],
    half: 0.27,
    colour: "teal",
    glow: 1,
    seed: 81,
  },
  {
    at: [-1.14, 0.09],
    half: 0.17,
    colour: "sunflower",
    glow: 0.7,
    seed: 82,
  },
  {
    at: [-0.58, 0.95],
    half: 0.22,
    colour: "petal",
    glow: 0.85,
    seed: 83,
  },
];
export var Mf = {
  height: 0.55,
  radius: 0.075,
  lean: 0.32,
  stagger: 0.06,
  jitter: 0.06,
};
export var Nf = 0.07;
