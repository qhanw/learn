function throttle(fn, await = 50) {
  let prev = new Date();
  return function (...args) {
    const now = new Date();
    if (+now - +prev > await) {
      fn.apply(this, args);
      prev = new Date();
    }
  };
}
