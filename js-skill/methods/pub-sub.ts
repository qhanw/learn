class Subject {
  #observers = [];
  #state;

  notify() {
    this.#observers.forEach((obs) => {
      obs.update();
    });
  }

  setState(state) {
    this.#state = state;
    this.notify();
  }

  getState() {
    return this.#state;
  }
  addObserver(obs) {
    this.#observers.push(obs);
  }
}

class Observer {
  #subject;

  constructor(subject) {
    this.#subject = subject;
    this.#subject.addObserver(this);
  }

  update() {
    console.log(this.#subject.getState());
  }
}

const sub = new Subject();

const obj1 = new Observer(sub);
const obj2 = new Observer(sub);

sub.setState(40);
