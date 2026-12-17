export function scrollIntoParent(e, t, n = 8) {
  let r = e.parentElement;
  while (r && !/(auto|scroll)/.test(getComputedStyle(r).overflowY)) {
    r = r.parentElement;
  }
  if (!r) {
    return;
  }
  let i = r.scrollTop + e.getBoundingClientRect().top - r.getBoundingClientRect().top - n;
  r.scrollTo({
    top: Math.max(0, i),
    behavior: t ? "smooth" : "auto",
  });
}
