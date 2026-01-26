/* ES6 iterator methods */

/* 1. entries() – Get index + value pairs */
// entries() returns an iterator of [index, value] pairs.
const skills = ["Html", "CSS", "JS"];
for (const [index, value] of skills.entries()) {
    // console.log(index, value);
}


/* 2. keys() – Get indexes */
const arr = [1,2,3];
for (let index of arr.keys()) {
    // console.log(index);
}


/* 3. values() – Get values */
const array = ["X", "Y", "Z"];
for (let value of array.values()) {
    // console.log(value);
}



/*    With Objects    */

/* 1. Object.keys() – Get all property names */
const user1 = {
  id: 101,
  name: "Manoj",
  role: "Frontend Developer"
};

const keys = Object.keys(user1);
console.log(keys);


/* 2. Object.values() – Get all property values */
const user2 = {
  id: 102,
  name: "Krishna",
  role: "Backend Developer"
};

const values = Object.values(user2);
console.log(values);


/* 3. Object.entries() – Get key-value pairs */
const user3 = {
  id: 103,
  name: "Manoj Krishna",
  role: "Full Stack Developer"
};
for (let [key, value] of Object.entries(user3)) {
    console.log(`${key} - ${value}`);
}