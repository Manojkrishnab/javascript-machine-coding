/* Adding (or) Removing */

/* 1. push() – Add to end (mutates) */
const arr1 = [1,2,3];
arr1.push(4);
// console.log(arr1);


/* 2. pop() – Remove from end (mutates) */
const arr2 = [1,2,3];
const last = arr2.pop();

// console.log(last);
// console.log(arr2);


/* 3. shift() – Remove from start (mutates) */
const queue = ["A", "B", "C"];
queue.shift();
// console.log(queue);


/* 4. unshift() – Add to start (mutates) */
const arr3 = [5,6,7];
arr3.unshift(4);
// console.log(arr3);

/* 5. concat() – Merge arrays (non-mutating) */
let x = [1,2,3];
let y = [4,5,6,7,8];
let mergedArr = x.concat(y);
console.log(mergedArr);




