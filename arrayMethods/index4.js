/* Conversion */

/* 1. join() – Convert array to string with separator */
const skills = ["HTML", "CSS", "JAVASCRIPT", "REACT"];
const result = skills.join(", ");
// console.log(result);

// join() returns a string, does not mutate the array.


/* 2. toString() – Convert array to comma-separated string */
const numbers = [1, 2, 3, 4, 5];
// console.log(numbers.toString());

// toString() always uses comma, no custom separator.


/* 3. Array.from() – Creates a new array from an array-like object or iterable. */
const range = Array.from({ length: 5 }, (_, i) => i + 1);
console.log(range);

/* 
 { length: 5 } => This tells JavaScript: “Create an array with 5 slots.” (like [empty × 5])
 (_, i) => i + 1 => This works just like map() and runs once for each index.
  _ => the current value (ignored here, since the array has no real values yet)
 i => the index (0, 1, 2, 3, 4)
*/
/* 
 “What does _ mean?
 It’s just a convention to indicate an unused parameter.
 Commonly used to generate ranges, pagination, dummy data, etc.
*/



/* 4. Array.isArray() – Checks if value is an array */
let isArray = Array.isArray([1,2,3]);
console.log(isArray);






