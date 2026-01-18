// Shallow Copy vs Deep Copy

// Shallow Copy
let obj1 = {name: "Manoj", address: {city: "Hyderabad"}};
let shallowObj = {...obj1};
shallowObj.name = "Krishna";
shallowObj.address.city = "Mumbai";
console.log(obj1.name);
console.log(obj1.address.city); // Modified original object also

// Deep Copy
let obj2 = {name: "Manoj", address: {city: "Hyderabad"}};
let deepObj = JSON.parse(JSON.stringify(obj2));
deepObj.name = "Sandeep";
deepObj.address.city = "Kolkata";
console.log(obj2.name);
console.log(obj2.address.city); // Original object not modified

/* Shallow copy copies only top-level properties, nested objects share the same reference.
Deep copy creates a completely new copy of all nested objects with different memory references. */