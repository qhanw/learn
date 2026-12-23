// function Observer() {
//   this.update = function () {};
// }

// function Subscribe() {}

// Subscribe.prototype.addObserver = function (observer) {};

// Subscribe.prototype.notify = function () {};

// const subscribe = new Subscribe();

// ----

// function ObserverList() {
//   this.observerLists = [];
// }

// ObserverList.prototype.add = (obj) => {
//   if (this.observerLists.indexOf(obj) != -1) {
//     return this.observerLists;
//   }
//   return this.observerLists.push(obj);
// };

// function Subject(){
//     this.observers = new ObserverList()
// }

// Subject.prototype.addObserver = function(observer){
//     this.observers.add(observer)
// }

// Subject.prototype.notify = function(params){
//     let count = this.observer.count();

//     for(let i= 0;i<count;i+=1){
//         this.observer.get(i).update(params)
//     }
// }

class Subject {
  private observers: Observer[] = [];
  private state;

  private notify() {
    this.observers.forEach((eachObserver) => {
      eachObserver.update();
    });
  }

  public addObserver(observer) {
    this.observers.push(observer);
  }

  public setState(state) {
    this.state = state;
    this.notify();
  }

  public getState() {
    return this.state;
  }
}

class Observer {
  private subject: Subject;

  constructor(subject: Subject) {
    this.subject = subject;
    this.subject.addObserver(this);
  }

  public update() {
    console.log(this.subject.getState());
  }
}

const subject = new Subject();

const ob1 = new Observer(subject);
const ob2 = new Observer(subject);

subject.setState(10);
