/* Implement a function that takes two sorted arrays and merges them into a single sorted 
array without using built-in sorting functions */

function mergeSortedArrays (arr1, arr2) {
    let i = 0, j = 0;
    let mergedArr = [];

    while (i < arr1.length && j < arr2.length) {
        if (arr1[i] < arr2[j]) {
            mergedArr.push(arr1[i]);
            i++;
        } else {
            mergedArr.push(arr2[j]);
            j++;
        }
    }

    while (i<arr1.length) {
        mergedArr.push(arr1[i]);
        i++;
    }

    while (j<arr2.length) {
        mergedArr.push(arr2[j]);
        j++;
    }

    return mergedArr;
}

let result = mergeSortedArrays([1,3,5,7,9,12], [1,2,4,6,8]);
console.log(result);