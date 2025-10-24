const prompt = require('prompt-sync')();

let temperature = parseInt(prompt("Enter temperature : "));
let conversionType = prompt("Enter conversion type (C2F for Celsius to Farenheit & F2C for Farnheit to Celsius) ");
converted = 0
    switch(conversionType){
        case "C2F":
            converted = (temperature * 9 / 5) + 32;
                break;
        case "F2C":
            converted = (temperature - 32) * 5 / 9;
                break;
        default:
            converted = "invalid"
    }
        console.log("The input is " + temperature);
        console.log("The converted value is " + converted);