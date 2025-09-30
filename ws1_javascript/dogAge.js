// human years to dog years
function humanToDogYears(humanAge) {
    if (typeof humanAge !== 'number' || humanAge < 0) {
        return "Please enter a valid positive number";
    }
    return humanAge * 7;
}

// function to handle browser input
function calculateDogAge() {
    const humanAgeInput = document.getElementById('humanAge');
    const resultElement = document.getElementById('result');
    
    // Convert input string to number
    const humanAge = parseFloat(humanAgeInput.value);
    
    // Use your existing function
    const result = humanToDogYears(humanAge);
    
    // Display results
    if (typeof result === 'string') {
        resultElement.textContent = result;
        resultElement.style.color = "red";
    } else {
        resultElement.textContent = `${humanAge} human years = ${result} dog years`;
        resultElement.style.color = "green";
    }
}

// test cases 
console.log(humanToDogYears(5));    //  35
console.log(humanToDogYears(-3));   // "Please enter a valid positive number"
console.log(humanToDogYears("10")); // "Please enter a valid positive number"