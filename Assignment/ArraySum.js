function arraySum(arr) {
    let sum = 0; // Initialize sum to 0
    for (let i = 0; i < arr.length; i++) { // Loop through each element
        sum += arr[i]; // Add each element to sum
    }
    return sum; // Return the final sum
}

// Example usage
console.log(arraySum([1, 2, 3, 4, 5])); // Output: 15