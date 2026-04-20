//1. String to Number conversion
const input = "25";
const convertedNumber = Number(input);
console.log(`Converted "${input}" to:`, convertedNumber, "| Type:", typeof convertedNumber);

//2. Testing Truthy & Falsy values
const valuesToTest = [0, "", "hello", null, undefined, NaN];

valuesToTest.forEach(val => {
    if (val) {
        console.log(`Value [${val}] is: Truthy`);
    } else {
        // Note: empty strings and nulls look blank in console, so we clarify
        console.log(`Value [${val === "" ? '""' : val}] is: Falsy`);
    }
});