function _new() {
  const res = {};
  const constructor = Array.prototype.shift.call(arguments);
  res.__proto__ = constructor.prototype;
  constructor.apply(res, arguments);
  return res;
}

function P(name, age) {
  this.name = name;
  this.age = age;
}

const p = new P("amy", 19);

const p1 = _new(P, "vice", 20);
console.log(p.name, p.age, p1.name, p1.age);
console.log(p.constructor, p1.constructor);
console.log(p.prototype)
