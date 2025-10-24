const prompt = require('prompt-sync')();

let plan = prompt("Enter plan type (monthly, quarterly, semi-annual, annual) : ");
let rate = parseInt(prompt("Enter the monthly rate : "));
let discount = 0
let months = 0
    switch(plan){
        case "monthly":
            months = 1
            discount = .00;
                break;
        case "quarterly":
            months = 3
            discount = .05;
                break;
        case "semi-annual":
            months = 6
            discount = .10;
                break; 
        case "annual":
            months = 12
            discount = .20;
                break;
        default:
            discount = "invalid";
    }
        let originalCost = months * rate; 

        let discountAmount = originalCost * (discount / 100);

        let finalCost = originalCost - discountAmount;

            console.log("You have a plan of " + plan + " and a cost of " + originalCost)
            
            console.log("You qualify for a discount of " + discount + " * 100. Where the final cost is $" + finalCost);