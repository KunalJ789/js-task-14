let choice = Number(prompt("Enter your choice: 1 or 2"));

let num1 = Number(prompt("Enter a number 1"));
let num2 = Number(prompt("Enter a number 2"));

switch (choice) {
  case 1: 
    if (num1 > 0 && num2 > 0) {
      console.log("This is a positive number");
    } else {
      console.log("It is a negative Number");
    }
    break;
  case 2:
    if (num1 > num2) {
      console.log("Num1 is Greater");
    } else if (num2 > num1) {
      console.log("Num2 is Greater");
    } else {
      console.log("both numbers are equal");
    }
    break;
  default:
    console.log("Invalid Choice");
    break;
}
console.log("This is the choice you have made ", choice);
console.log("This is the number 1 you have selected ", num1);
console.log("This is the number 2 you have selected ", num2);
