//inheritance :- is a fundamental mechanism of Object-oriented programming languages (OOP) that allows a new class to acquire the properties (fields) and behaviors (methods) of an existing class
// TYPES:- 
// Single Inheritance :- when a single child class inherit a single parent class 
// multilevel inheritance :- when a child class inherit another child class 
// Hierarchial inheritance :- when a single child class inherit more than one inherit class 


// ============================= Example of single inheritance =====================================

// class Parent {
//     constructor(a, b) {
//         this.a = a
//         this.b = b
//     }
// }
// class child extends Parent {
//     display() {
//         console.log(`In display a=${this.a} and b=${this.b}`)
//     }
// }
// var obj = new child(10, 20)
// obj.display()


// ============================= Example of multilevel inheritance ==================================

// class Parent1{
//     constructor(){
//         this.a=[10,20,30,40,50,60,70,80,90,100]
//     }
// }
// class child extends Parent1{
//     display(){
//         console.log(this.a)
//     }
// }
// class GrandChild extends child{
//     reverse(){
//         this.a.reverse()
//     }
// }
// var obj = new GrandChild()
// console.log("original array is:")
// obj.display()
// obj.reverse()
// console.log("reverse array is :")
// obj.display()

// ============================= Example of Hierarchial inheritance ===================================

// class parent {
//     constructor(a, b) {
//         this.a = a
//         this.b = b
//     }
// }
// class Add extends parent {
//     display() {
//         console.log(`${this.a}+${this.b} =${this.a + this.b}`)
//     }
// }
// class Sub extends parent {
//     display() {
//         console.log(`${this.a}-${this.b} =${this.a - this.b}`)
//     }
// }
// class mul extends parent {
//     display() {
//         console.log(`${this.a}*${this.b} =${this.a * this.b}`)
//     }
// }
// class div extends parent {
//     display() {
//         console.log(`${this.a}/${this.b} =${this.a / this.b}`)
//     }
// }
// var obj1 = new Add(15, 6)
// var obj2 = new Sub(15, 6)
// var obj3 = new mul(15, 6)
// var obj4 = new div(15, 6)
// obj1.display()
// obj2.display()
// obj3.display()
// obj4.display()

// ================================  Accesssing overridden method ======================================

// class Test {
//     display() {  // overridden method 
//         console.log("in display() of test class")
//     }
// }
// class sample extends Test {
//     display() {
//         super.display() // Accessing overridden method
//         console.log("in display of sample class")
//     }
// }
// var obj = new sample()
// obj.display()


// ================================== constructor in parent class ========================================

// class parent{
//     constructor(){
//         console.log("constructing class parent")
//     }
//     show(){
//         console.log("in show of parent class")
//     }
// }
// class child extends parent {
//     display(){
//         console.log("in display of parent class")
//     }
// }
// var obj=new child()
// obj.show()
// obj.display()

// ================================== constructor in child class ======================================

class parent{
    show(){
        console.log("in show() of parent class")
    }

}
class child extends parent{
    constructor(){
        super()
        console.log("constructing class parent")
    }
}
var obj =new child
obj.show()
