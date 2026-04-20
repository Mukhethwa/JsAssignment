// 1. Spread Operator
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combinedArray = [...arr1, ...arr2];
console.log("Combined Array:", combinedArray);

// 2. Pattern Printing (Pyramid)
const rows = 5;
for (let i = 1; i <= rows; i++) {
    let spaces = " ".repeat(rows - i);
    let stars = "* ".repeat(i);
    console.log(spaces + stars);
}

// 3. While Loop Countdown
console.log("Countdown:");
let count = 10;
while (count >= 1) {
    console.log(count);
    count--;
}