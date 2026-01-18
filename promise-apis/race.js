// Promise.race

const p1 = new Promise((resolve,reject) => {
    setTimeout(() => {
        // resolve("P1 Success");
        reject("P1 Failed");
    }, 2000)
});

const p2 = new Promise((resolve,reject) => {
    // resolve("P2 Success");
    reject("P2 Failed");
});

const p3 = new Promise((resolve,reject) => {
    setTimeout(() => {
        resolve("P3 Success");
    }, 4000)
});

Promise.race([p1,p2,p3]).then(res => console.log(res))
.catch(res => console.log(res));

// Output will be a Single value.