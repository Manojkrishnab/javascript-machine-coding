// Promise

Promise.resolve().then(() => {
    setTimeout(() => {
        console.log("Promise Resolved");
    }, 2000)
})

const getPromiseData = new Promise((resolve,reject) => {
    resolve("Promise Executed");
    reject("Promise Failed");
})

getPromiseData.then(data => console.log(data))
.catch(data => console.error(data));