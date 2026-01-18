// Call, Apply and Bind => These are used to Reuse functions with different objects.

let person = {name: "Manoj"};

function greet(city, state) {
    console.log(`Hi, this is ${this.name} from ${city}, ${state}.`);
}

greet.call(person, "Hyderabad", "Telangana");

greet.apply(person, ["Chennai", "Tamilnadu"]);

let bindFn = greet.bind(person, "Proddatur", "Andhra Pradesh");
bindFn();

/* call and apply invoke the function immediately with a given this value, the only 
difference is how arguments are passed. bind returns a new function with permanently bound this for 
later execution. */