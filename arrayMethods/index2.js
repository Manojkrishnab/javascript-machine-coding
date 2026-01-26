/* Array methods for Searching & Checking */

/* 1. find() – Get the First matching element */
const users = [
    { id: 101, name: "Kishore", isActive: false },
    { id: 102, name: "Ravi", isActive: true },
    { id: 103, name: "Priya", isActive: true }
];

const activeUsers = users.find(user => user.isActive);
// console.log(activeUsers);
// find() returns the first matching element, not an array.


/* 2. findIndex() – Get index of first matching element */
const products = [
    { id: 1, name: "Laptop" },
    { id: 2, name: "Mouse" },
    { id: 3, name: "Keyboard" }
];
const index = products.findIndex(item => (item.name === "Mouse"));
// console.log(index);
// Returns index, or -1 if not found.


/* 3. some() – Check if at least one element matches */

const emails = ["ravi@gmail.com", "deepak@yahoo.com", "priya@gmail.com"];
const hasGmail = emails.some(email => email.endsWith("@gmail.com"));
// console.log(hasGmail);

// some() returns true/false if any element satisfies the condition.


/* 4. every() – Check if all elements satisfy a condition */

const fields = ["Manoj", "manoj@gmail.com", "9876543210"];
const isFormValid = fields.every(field => field.trim() !== "");
// console.log(isFormValid);

// every() returns true only if all elements pass the condition.


/* 5. includes() – Check if value exists */
const allowedRoles = ["Admin", "Manager"];
const userRole = "Admin";

const access = (allowedRoles.includes(userRole)) ? "Access Granted" : "Access Denied";
// console.log(access);

// Works with strings also:
const email = "john@gmail.com";
// console.log(email.includes("@gmail.com"));


/* 6. indexOf() – First occurrence index */
const colors = ["red", "blue", "green", "blue"];
const firstBlueIndex = colors.indexOf("blue");
console.log(firstBlueIndex);
// if Not found → returns -1


/* 7. lastIndexOf() – Last occurrence index */
const lastBlueIndex = colors.lastIndexOf("blue");
console.log(lastBlueIndex);


/* 
NOTE:
indexOf() is used to find the position of a primitive value, whereas findIndex() is used to find 
the position of an element based on a custom condition, especially useful for arrays of objects.
*/