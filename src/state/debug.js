import { create } from "zustand";
export var useDebugFlags = create((e) => ({
  route: true,
  frames: true,
  hitBoxes: true,
  stops: true,
  set: (t) => e(t),
}));
export var Xi = {
  s: 0,
  v: 0,
};
export var Zi = {
  overrides: {},
  version: 0,
  dockPreview: false,
  mode: "free",
};
export var Qi = {
  all: false,
};
export var $i = Math.PI / 180;
