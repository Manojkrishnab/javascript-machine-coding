/* Different ways to create an Object */

/* 1. Object Literal (Most Common) */
const user1 = {
    name: "John", role: "Frontend developer"
};


/* 2. Using new Object() - Less commonly used, but good to know. */
const user2 = new Object();
user2.name = "John";
user2.gender = "Male";


/* 3. Using Constructor Function - Used in older codebases */
function User(name, age) {
    this.name = name;
    this.age = age;
}

const user3 = new User("Watson", 25);


/* 4. Using Object.create() - Creates object with a specific prototype. */
const proto = {
    greet() {
        console.log("Hello");
    }
}
const user4 = Object.create(proto);
user4.name = "Will smith";
console.log(user4.name);
user4.greet();


/* 5. Using ES6 Class - Modern OOP style (internally still prototype-based). */
class User1 {
    constructor(name, role) {
        this.name = name;
        this.role = role;
    }
}

const user5 = new User1("David", "Backend developer");


/* 6. Using Factory Function - Common in functional programming style. */
function createUser(name, role) {
    return {
        name, role
    }
}

const user6 = createUser("Sandeep", "Manager");


/* 7. Object.seal() - prevents adding or deleting properties but allows modifying existing ones */
const person1 = {
    name: "Ramana", city: "Hyderabad"
}
Object.seal(person1);
person1.city = "Mumbai";
person1.gender = "Male";  // Not Allowed
delete person1.city;      // Not Allowed
// console.log(person1.gender);


/* 8. Object.freeze() - makes the object completely immutable—no adding, deleting, or modifying properties. */
const person2 = {
    name: "Sharath", city: "Dehradun"
}
person2.city = "Mumbai";  // Not Allowed
person2.gender = "Male";  // Not Allowed
delete person2.city;      // Not Allowed