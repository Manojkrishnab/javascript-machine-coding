// Promise.allSettled

const p1 = new Promise((resolve,reject) => {
    setTimeout(() => {
        resolve("P1 Success");
        reject("P3 Failed");
    }, 2000)
});

const p2 = new Promise((resolve,reject) => {
    // resolve("P2 Success");
    reject("P2 Failed");
});

const p3 = new Promise((resolve,reject) => {
    resolve("P3 Success");
    reject("P3 Failed");
});

Promise.allSettled([p1,p2,p3]).then(res => console.log(res))
.catch(res => console.log(res));

// Output will be an Array of objects.