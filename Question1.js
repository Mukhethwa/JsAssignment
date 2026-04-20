const score = 85;
let grade;

// Grade calculation using switch
switch (true) {
    case (score >= 90 && score <= 100):
        grade = 'A';
        break;
    case (score >= 80):
        grade = 'B';
        break;
    case (score >= 70):
        grade = 'C';
        break;
    case (score >= 60):
        grade = 'D';
        break;
    default:
        grade = 'F';
}

console.log(`Score: ${score}, Grade: ${grade}`);

//Pass/Fail check using Ternary Operator
const result = score >= 60 ? "Passed" : "Failed";
console.log(`Result: ${result}`);