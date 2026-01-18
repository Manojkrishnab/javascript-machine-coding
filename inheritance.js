/* Prototypal Inheritance is a feature in JavaScript where objects inherit properties and 
methods from another object. 
A Prototype is an object that is associated with every JavaScript function and object. */

const parent = {
    // short hand notation of writing an method in an object.
    getInfo() {
        console.log("Hello");
    },
    greet: function() {
        console.log("Hello World!");
    }
}
const child = {};
child.__proto__ = parent;
child.getInfo();

// Recommended
const obj1 = {
    name: "Obj1",
    getInfo() {
        console.log("This is from Obj1");
    }
}
const obj2 = {};
Object.setPrototypeOf(obj2, obj1);
obj2.getInfo();