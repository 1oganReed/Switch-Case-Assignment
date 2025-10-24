// switch .. case
// Q1 : Coffee size pricing
// ask user the size of coffee - depending on the size, charge them
// small, medium, large, extralarge
// $2.50, $3.50, $4.50, $5.50
const prompt = require('prompt-sync')();

let coffeeSize = prompt("Enter the coffee size : ");
let price=0;

switch(coffeeSize){
    case "small":
        price=2.50;
        break;
    case "medium":
        price=3.50;
        break;
    case "large":
        price=4.50;
        break;
    case "grande":
        price=5.00;
        break;
    default:
        price="Invalid";
}

    console.log("Coffee Size : " + coffeeSize);
    console.log("Price : $ " + price)