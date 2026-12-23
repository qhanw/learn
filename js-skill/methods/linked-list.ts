// https://juejin.cn/post/6844904126258610183
// @ts-ignore
// @ts-nocheck
function linkedList() {
  let Node = function (el) {
    this.el = el;
    this.next = null;
  };

  let length = 0;
  let head = null;

  this.append = (el) => {
    let node = new Node(el),
      current;

    if (!head) {
      head = node;
    } else {
      current = head;
      while (current.next) {
        current = current.next;
      }
      current.next = node;
    }
    length += 1;
  };

  this.insert = (pos, el) => {
    if (pos >= 0 && pos <= length) {
      let node = new Node(el),
        previousNode = null,
        current = head,
        curIdx = 0;

      if (pos === 0) {
        node.next = current;
        head = node;
      } else {
        while ((curIdx += 1) < pos) {
          previousNode = current;
          current = current.next;
        }
        node.next = current;
        previousNode.next = node;
        length += 1;
        return true;
      }
    } else {
      return false;
    }
  };

  this.removeAt = (pos) => {
    if (pos >= 0 && pos < length) {
      let previousNode = null,
        current = head,
        curIdx = 0;
      if (pos === 0) {
        head = current.next;
      } else {
        while ((curIdx += 1) < pos) {
          previousNode = current;
          current = current.next;
        }
        previousNode.next = current.next;
      }
      length -= 1;
      return current.el;
    } else {
      return null;
    }
  };

  this.remove = (el) => {
    let idx = this.indexOf(el);
    this.removeAt(idx);
  };

  this.indexOf = (el) => {
    let idx = -1,
      curIdx = -1,
      current = head;

    while (current) {
      idx += 1;
      if (current.el === el) {
        curIdx = idx;
        break;
      }
      current = current.next;
    }
    return curIdx;
  };

  this.isEmpty = () => {};

  this.size = () => {
    return length;
  };

  this.toArray = () => {
    let current = head,
      results = [];

    while (current) {
      results.push(current.el);
      current = current.next;
    }

    return results;
  };
}
