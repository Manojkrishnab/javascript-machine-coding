// Flatten an array without flat() method
/* We iterate through the array, and whenever we find a nested array, we recursively 
flatten it and merge the result. This continues until all elements are primitive values. */

function flatten(arr) {
    let result = [];

    for (let i=0; i<arr.length; i++) {
        if (Array.isArray(arr[i])) {
            result = result.concat(flatten(arr[i]));
        } else {
            result.push(arr[i]);
        }
    }

    return result;
}

let arr1 = [1, [2, [3,4]], [5], 6];
console.log(flatten(arr1));

// console.log(typeof null);