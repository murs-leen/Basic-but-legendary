const student = {
  stu2() {
    console.log("student fee");
  },
  name: "Zahid Mursleen",
  marks: 94.76,

  printMarks: function () {
    //method 1 to create functions in objects...
    console.log("marks = ", this.marks);
  },
};
const fees = {
  fee: 5000,
};
fees.__proto__ = student; //.__proto__ is used to access methods of one obj to another obj...

// classes....
// classes are behave like a blueprint for objs. We can create multiple objs with just a single class.
class Car {
  start() {
    console.log("start");
  }
  stop() {
    console.log("stop");
  }
  setName(brand) {
    this.brand = brand;
  }
}

let fortuner = new Car();
fortuner.setName("fortuner");
let crolla = new Car();
crolla.setName("Crolla");

//inheritance...
class person{
  eat(){
    console.log('eat');
  }
  sleep(){
    console.log('Sleep');
  }
}
class programmer extends person{ // extend keyword is used to inherit properties form parent to child.....
  work(){
    console.log('coding,development,DSA');
  }
}

let zahid = new programmer();

let num