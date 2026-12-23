function debounce(fn, await = 300, immediate) {
  let timer;
  return function (...args) {
    if (immediate) fn.apply(this, args);
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      return fn.apply(this, args);
    }, await);
  };
}

function throttle(fn, wait) {
  let prev = new Date();
  return (...args) => {
    const now = new Date();
    if (now - prev > wait) {
      fn.apply(this, args);
      prev = new Date();
    }
  };
}

function debounce(fn, wait) {
  let timer;
  return (...args) => {
    if (timer) clearTimeout(timer);

    timer = setTimeout(() => fn.apply(this, args), wait);
  };
}
