const prompt = require('prompt-sync')();

let zone = prompt("Enter the shipping zone (local, regional, national, or international) : ");
let weight = parseInt(prompt("Enter the package weight (in lbs) : "));
let rate = 0;
    switch(zone){
        case "local":
             rate = 2.50;
                 break;
        case "regional":
             rate = 3.50;
                 break;
        case "national":
             rate = 5.00;
                 break;
        case "international":
             rate = 10.00;
                 break;
        default:
            rate = "invalid";
    }
        let total = weight * rate;

            console.log("In the shipping zone " + zone + " and a package weight of " + weight);
            console.log("The rate per pound is $" + rate + " and the total is " + total);