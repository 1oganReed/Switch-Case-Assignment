const prompt = require('prompt-sync')();
let month = prompt("Enter a month name : ");
let season = 0;
switch(month){
    case "December" || "January" || "February":
        season = "Winter";
        break;

    case "March":
    case "April":
    case "May":
        season = "Spring";
        break;

    case "June":
    case "July":
    case "August":
        season = "Summer";
        break;

    case "September":
    case "October":
    case "November":
        season = "Fall";
        break;
    default:
        season= "Invalid";
}
console.log("For the month of " + month);
console.log("The season is " + season);