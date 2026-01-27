/* 
 Promise Chaining:
 Executing multiple async operations one after another, where each .then() returns a new Promise 
 and passes its result to the next .then().
*/

function getUser() {
    return new Promise((resolve, reject) => {
        setTimeout(() => resolve({ id: 1, name: "Manoj" }), 1000);
    })
}

function getOrders(userId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => resolve(["Order-1", "Order-2"]), 1000);
    })
}

function getOrderDetails(orderDetails) {
    return new Promise((resolve, reject) => {
        setTimeout(() => resolve(orderDetails), 1000);
    })
}

getUser().then(user => {
    console.log("User: ", user);
    return getOrders(user.id);
})
.then(orders => {
    console.log("Orders: ", orders);
    return getOrderDetails(orders[0]);
})
.then((details) => {
    console.log("Order details: ", details);
})
.catch(error => {
    console.log("Error: ", error);
})


/* 
 NOTE:
 Each .then() must return something to pass to the next .then().
 Returning a Promise automatically waits for it.
 A single .catch() handles errors from the entire chain.

*/


