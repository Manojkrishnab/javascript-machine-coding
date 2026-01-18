// Write a JavaScript function to return the Fibonacci series up to a given number.

const getFibonacciSeries = (n) => {
    if (n<0) return [];

    let fibonacciSeries = [];

    for (let i=0; i<=n; i++) {
        if (i <= 1) {
            fibonacciSeries.push(i);
        } else {
            let num = fibonacciSeries[i-1] + fibonacciSeries[i-2];
            fibonacciSeries.push(num);
            // if (fibonacciSeries[fibonacciSeries.length-1] > n) {
            //     fibonacciSeries.pop();
            //     break;
            // }
        }
    }

    return fibonacciSeries;
}

let result = getFibonacciSeries(7);
console.log(result);

// 0 1 1 2 3 5 8