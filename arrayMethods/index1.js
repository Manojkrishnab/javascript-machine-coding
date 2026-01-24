/* Array methods for Iteration & Transformation */

/* 1. Map method– Transforming data
map() returns a new array by transforming each element. Used heavily for UI rendering. */

const users1 = [
  { id: 1, name: "Manoj", role: "Admin" },
  { id: 2, name: "Ravi", role: "User" },
  { id: 3, name: "Priya", role: "Manager" }
];

const userNames = users1.map(user => user.name);
// console.log(userNames);


/* 2. forEach()– Performing side effects (no return)
forEach() is used when we just want to iterate and perform an action, not return a new array. */

const salaries = [20000, 35000, 42000];
let total = 0;
salaries.forEach(amount => total += amount);
// console.log(total);


/* 3. filter()– Selecting required data
filter() returns a new array with only elements that satisfy the condition. */

const employees = [
  { name: "Amit", active: true },
  { name: "Neha", active: false },
  { name: "Suresh", active: true }
];

const activeEmployees = employees.filter(emp => emp.active).map(emp => emp.name);
// console.log(activeEmployees);


/* 4. reduce() – Accumulating to a single value / object
reduce() reduces an array to a single value (number, object, array).
 */

// Example 1: Total cart price
const cart = [
  { product: "Mobile", price: 15000 },
  { product: "Headphones", price: 2000 },
  { product: "Charger", price: 500 }
];

const totalCartPrice = cart.reduce((sum, item) => sum + item.price, 0);
// console.log(totalCartPrice);

// Example 2: Grouping
const users = [
  { name: "Manoj", role: "Admin" },
  { name: "Sandeep", role: "User" },
  { name: "Priya", role: "Admin" }
];

const groups = users.reduce((acc, user) => {
    if (!acc[user.role]) acc[user.role] = [];
    acc[user.role].push(user);
    return acc;    // Whatever we return becomes the accumulator for the next iteration
}, {})
// console.log(groups);


/* 5. flat() – Flatten nested arrays */
// flat(depth) flattens nested arrays up to given depth.
const arr = [1, 2, [3, 4], [5, [6, 7]]];
const flattenedArr = arr.flat(2);   // default depth = 1
// console.log(flattenedArr);


/* 6. flatMap() – map + flat in one step */
// flatMap() first maps, then flattens one level.
const emps = [
  { name: "Manoj", skills: ["React", "JS"] },
  { name: "Suresh", skills: ["Node", "MongoDB", "JS"] }
];

const allSkills = emps.flatMap(emp => emp.skills);
// console.log(allSkills);


/* 7. slice() – Non-mutating (creates new array) */
const numbers = [10, 20, 30, 40, 50];
const subArr = numbers.slice(1,4);
// console.log(subArr);

// Use-case: Pagination => const pageData = data.slice(startIndex, endIndex);


/* 8. splice() – Mutating (adds/removes elements) */
const fruits = ["Apple", "Banana", "Mango", "Orange"];
fruits.splice(1, 0, "Kiwi");
console.log(fruits);  // added a new item without deleting at index 1

fruits.splice(1, 2, "Pineapple");
console.log(fruits); // deleted two items from index 1 and added a new item







