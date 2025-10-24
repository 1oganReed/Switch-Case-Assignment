const prompt = require('prompt-sync')();

let level= prompt("Enter employee level (junior, mid, senior, or lead) : ");
let salary= parseInt(prompt("Enter your base salary : "));
let percent= 0;

    switch(level){
        case "junior":
            percent = .05 ;
            break;
        case "mid":
            percent = .10 ;
            break;
        case "senior":
            percent = .15 ;
            break;
        case "lead":
            percent = .20 ;
            break;
        default:
            percent = invalid;
    }
        let bonus = salary * percent;

        let total = salary + bonus;

            console.log("At your employee level " + level + " and a base salary of " + salary + " you get a bonus of " + percent + " times 100");
    
             console.log("Your total salary is " + total)