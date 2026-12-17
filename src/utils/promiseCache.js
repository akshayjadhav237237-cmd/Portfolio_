function cachedPromise(e, t, n) {
  if (t in e) {
    return e[t];
  }
  let r = n();
  if (!r) {
    e[t] = undefined;
    return;
  }
  let i = r.then(
    () => {
      e[t] = undefined;
    },
    (n) => {
      e[t] = undefined;
      throw n;
    },
  );
  e[t] = i;
  return i;
}
