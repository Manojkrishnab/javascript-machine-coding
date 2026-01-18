// CURRYING, Infinite sum
/* Currying in JavaScript is a technique of transforming a function with multiple 
arguments into a sequence of functions, each taking one argument at a time. */

function sum(a) {
    return function(b) {
        if (b) {
            return sum(a+b);
        }
        return a;
    }
}

let result = sum(1)(5)();
console.log(result);