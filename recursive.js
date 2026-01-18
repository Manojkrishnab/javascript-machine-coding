/* A Recursive function is a function that calls itself until a base condition 
is met to stop the recursion. */

const factorial = (n) => {
    if (n<0) return "Negative numbers are not allowed!";

    if (n===1 || n===0) {
        return 1;
    } else {
        return n * factorial(n-1);
    }
}

let result = factorial(6);
console.log(result);