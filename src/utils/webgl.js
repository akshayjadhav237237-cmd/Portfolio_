var webglCache;
export function hasWebGL() {
  if (webglCache !== undefined) {
    return webglCache;
  }
  try {
    let e = document.createElement("canvas");
    let t = e.getContext("webgl2") ?? e.getContext("webgl");
    webglCache = t !== null;
    t?.getExtension("WEBGL_lose_context")?.loseContext();
  } catch {
    webglCache = false;
  }
  return webglCache;
}
