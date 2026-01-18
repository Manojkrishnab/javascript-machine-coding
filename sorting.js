// Sort an array without using built-in methods

function getSortedArray (arr) {
    let n = arr.length;

    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n-i-1; j++) {
            if (arr[j] > arr[j+1]) {
                let temp = arr[j];
                // swaping the positions
                arr[j] = arr[j+1];
                arr[j+1] = temp;
            }
        }
    }

    return arr;
}

let result = getSortedArray([1,3,1,2,5,4]);
console.log(result);