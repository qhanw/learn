const PENDING = "pending";
const FULFILLED = "fulfilled";
const REJECTED = "rejected";
function myPromise(constructor) {
  this.status = PENDING;
  this.value = undefined;
  this.reason = undefined;
  const self = this;

  function resolve(value) {
    if (self.status === PENDING) {
      self.value = value;
      self.status = FULFILLED;
    }
  }

  function reject(reason) {
    if (self.status === PENDING) {
      self.reason = reason;
      self.status = REJECTED;
    }
  }

  try {
    constructor(resolve, reject);
  } catch (e) {
    reject(e);
  }
}

myPromise.prototype.then = function(onFulfilled, onRejected) {
  if (this.status === FULFILLED) onFulfilled(this.value);
  if (this.status === REJECTED) onRejected(this.reason);
};
myPromise.prototype.catch = function(onRejected) {
  return this.then(null, onRejected);
};

const p = new myPromise(function(resolve, reject) {
  //resolve(1);
  reject(2);
});
p.then(x => console.log(x), x => console.log(x));
const px = new myPromise(function(resolve, reject) {
  reject(3);
});
px.catch(x => console.log(x));
