class Shape {
  constructor() {
    if (new.target === Shape) {
      throw new Error('Cannot create an object of an abstract class');
    }
  }
  area() {
    throw new Error('Child class must implement area()');
  }
}

class Circle extends Shape {
  constructor(r) {
    super();
    this.r = r;
  }
  area() {
    return Math.PI * this.r * this.r;
  }
}

class square extends Shape {

    constructor(side){
        super();
        this.side=side;
    }

    area(){
        return this.side*this.side;
    }

}

// console.log(new Circle(2).area());
// console.log(new square(10).area())
//  new Shape();   // throws an error
 const shape=[new Circle(3) , new square(20)];
 shape.forEach(s => console.log(s.area()));