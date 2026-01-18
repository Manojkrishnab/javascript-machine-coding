// Write a JavaScript function to find all prime numbers up to a given number.

const primeNumbers = (n) => {
    if (n<2) return [];

    let primeNums = [];

    for (let i=2; i<=n; i++) {
        let count = 0;
        for (let j=2; j<=Math.sqrt(i); j++) {
            if (i%j === 0) count++;
        }
        if (count === 0) {
            primeNums.push(i);
        }
    }
    return primeNums;
}

let result = primeNumbers(42);
console.log(...result);