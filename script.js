// Even or Odd 

let num = Number(prompt("Enter a number:"));

if (num % 2 === 0) {
    console.log("Even");
} else {
    console.log("Odd");
}

//Pass or Fail

let score = Number(prompt("Enter your marks:"));

if (score >= 50) {
    console.log("Pass");
} else {
    console.log("Fail");
}

// Counter 1 to 10

for (let i = 1; i <= 10; i++) {
    console.log(i);
}

// Countdown

for (let i = 10; i >= 1; i--) {
    console.log(i);
}

console.log("Countdown Complete!");

// Multipilication

let number = Number(prompt("Enter a number which you want to multiply:"));

for (let i = 1; i <= 10; i++) {
    console.log(`${number} x ${i} = ${number * i}`);
}

// Username and Password

let username = prompt("Enter username:");
let password = prompt("Enter password:");

if (username === "admin") {
    if (password === "12345") {
        console.log("Login Successful");
    } else {
        console.log("Username not found");
    }
} else {
    console.log("Incorrect Password");
}

// Shopping discount

let isMember = prompt("Are you a member? (yes/no)");
let bill = Number(prompt("Enter your bill amount:"));

if (isMember.toLowerCase() === "yes") {
    if (bill > 100) {
        let discount = bill * 0.10;
        let finalBill = bill - discount;

        console.log("10% Discount Applied");
        console.log("Final Bill: $" + finalBill);
    } else {
        console.log("No discount. Bill must be over $100.");
    }
} else {
    console.log("No discount. Members only.");
}