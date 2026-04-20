const greetingBot = (name, isMorning) => {
    //Logical approach: if isMorning is true, use first string, else second
    return isMorning 
        ? `Good morning, ${name}!` 
        : `Hello, ${name}!`;
};

//Testing with multiple inputs
console.log(greetingBot("Alice", true));  //Good morning, Alice!
console.log(greetingBot("Bob", false));   //Hello, Bob!