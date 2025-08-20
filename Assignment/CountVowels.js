function countVowels(str) {
    let count = 0; // Initialize vowel count
    let vowels = "aeiouAEIOU"; // Include both lowercase and uppercase vowels

    for (let i = 0; i < str.length; i++) {
        if (vowels.includes(str[i])) {
            count++; // If character is a vowel, increment count
        }
    }

    return count; // Return the total number of vowels
}


// Example usage
console.log(countVowels("Hello World")); // Output: 3 (e, o, o)
console.log(countVowels("JavaScript")); // Output: 3 (a, a, i)
console.log(countVowels("ChatGPT")); // Output: 2 (a, i)

