const prompt = require('prompt-sync')();

let amount = parseInt(prompt("Enter amount of currency in USD : "));
let target = prompt("Enter the target currency (EUR, GBP, JPY, AUD) : ")
let rate = 0
    switch(target){
        case "EUR":
            rate = 0.93;
                break;
        case "GBP":
            rate = 0.80;
                break;
        case "JPY":
            rate = 150.20;
                break;
        case "AUD":
            rate = 1.52;
                break;
        default:
            rate = "invalid";
    }
    let convertedAmount = amount * rate;
        
        console.log("The original USD $" + amount); {
            if(target = "EUR"){
                console.log("The converted amount is €" + convertedAmount);
            }
                else if(target = "GBP"){
                    console.log("The converted amount is £" + convertedAmount)
                }

                else if(target = "JPY"){
                    console.log("The converted amount is ¥" + convertedAmount)
                }

                else if(target = "AUD"){
                    console.log("The converted amount is $" + convertedAmount)
                }

            }
        
