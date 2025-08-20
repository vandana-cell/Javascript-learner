function countWords(str) {
    let count = 0;
    let inWord = false;

    for (let i = 0; i < str.length; i++) {// Step 3: Loop through each character

        if (str[i] !== ' ' && !inWord) { //If current character is NOT a space and we are NOT inside a word

            count++;//Increment word count

            inWord = true; // Mark that we are inside a word

        } else if (str[i] === ' ') { // If current character is a space
            inWord = false;// Mark that we are outside a word

        }
    }

    return count;//  Return the total word count

}

// Example usage
console.log(countWords("Hello world!"));                  // Output: 2
console.log(countWords("  JavaScript is awesome!   "));   // Output: 3
console.log(countWords("Count the words in this sentence.")); // Output: 6
console.log(countWords("   "));                           // Output: 0
console.log(countWords(""));                              // Output: 0
