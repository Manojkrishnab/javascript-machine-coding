// Bind Polyfill
let person = {firstName: "Manoj", lastName: "Krishna"};

function getInfo(city, state, country) {
    let info = `This is ${this.firstName} ${this.lastName} from ${city}, ${state}, ${country}`;
    console.log(info);
}

Function.prototype.myBind = function (...args) {
    let fn = this;
    let params = args.slice(1);

    return function(...args2) {
        fn.apply(args[0], [...params, ...args2]);
    }
}

let personDetails = getInfo.myBind(person, "Hyderabad", "Telangana");
personDetails("India");

/* myBind returns a new function that stores the reference of the original function and 
the this context using closure. When the returned function is called, it invokes the original 
function using apply with pre-filled and runtime arguments. */