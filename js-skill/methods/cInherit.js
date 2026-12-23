function object(o) {
  function F() {}
  F.prototype = o;
  return new F();
}

function inheritPrototype(sub, sup) {
  const prototype = object(sup.prototype);
  prototype.constructor = sub;
  sub.prototype = prototype;
}

function Sup(name) {
  this.name = name;
  this.colors = ["red", "blue", "grey"];
}

Sup.prototype.sayName = function() {
  console.log(this.name);
};

function Sub(name, age) {
  Sup.call(this, name);
  this.age = age;
}
// Sub.prototype = new Sup();
// Sub.prototype.constructor = Sub;
inheritPrototype(Sub, Sup);
Sub.prototype.sayAge = function() {
  console.log(this.age);
};

const p = new Sub('Tod', 22)

p.sayName();
p.sayAge()