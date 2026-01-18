/* A Closure is the combination of a function bundled together (enclosed) with references 
to its lexical environment. 
Closures can also be used for Data hiding and Encapsulation. */

function createCounter() {
    let count = 0;

    return function() {
        count++;
        return count;
    }
}
let counter = createCounter();
counter();
counter();
console.log(counter());

/* Here the returned function forms a closure over the variable 'count'. Even though createCounter() 
has already finished execution, count is still accessible and updated on every call 
because JavaScript preserves the lexical environment in which the function was created. 
This allows count to behave like private state that cannot be accessed directly from outside. */