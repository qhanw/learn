function curry(fn, args) {
  let length = fn.length;
  let args = args || [];

  return function () {
    let newArgs = args.concat(Array.prototype.slice.call(arguments));

    if (newArgs.length < length) {
      return curry.apply(this, fn, newArgs);
    }
    return fn.apply(this, newArgs);
  };
}

const curry1 =
  (fn, arr = []) =>
  (...args) =>
    ((arg) => (arg.length === fn.length ? fn(...arg) : curry(fn, arg)))([
      ...arr,
      ...args,
    ]);
