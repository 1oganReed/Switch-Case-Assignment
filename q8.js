const prompt = require('prompt-sync')();

let vehicle = prompt("Enter vehicle type (motorcyle, car, suv, truck) : ");
let hours = parseInt(prompt("Enter hours parked : "));
let rate = 0; 
let total = 0;
    switch(vehicle) {
        case "motorcycle":
            rate= 2;
                break;
        case "car":
            rate= 3;
                break;
        case "suv":
            rate= 4;
                break;
        case "truck":
            rate= 5;
                break;
        default:
            rate= "invalid";
    }

        console.log("The vehicle type " + vehicle + " and parked for hours of " + hours); {
            if (hours > 5){
                total = 10 + (rate * hours);
            }
            else if(hours <=5 ){
                total = rate * hours;
            }
        }
            
        console.log("The total fee is $" + total);