function findLargest(arr) {
    if (arr.length === 0) return 'Array is empty';

    let largest = arr[0]; // Start by assuming the first element is the largest

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > largest) {
            largest = arr[i]; // Update if current element is larger
        }
    }

    return largest;
}

// Example usage
console.log(findLargest([10, 20, 5, 8, 25, 15])); // Output: 25