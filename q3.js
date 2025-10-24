const prompt = require('prompt-sync')();

let movie = prompt("Enter movie name : ");
let rating= prompt("Enter movie rating : ");
let guide= 0;
    switch(rating){
        case "G":
            guide = "General Audiences: suitable for all ages";
            break;
        case "PG":
            guide = "Parental Guidance Suggested: some material may not be suitable for young children";
            break;
        case "PG-13":
            guide = "Parents Guidance < 13: some material may be inappropiate for children under 13";
            break;
        case "R":
            guide = "Restricted: for adults, children under 17 must be accompanied by parent or adult guardian";
            break;
        case "NC-17":
            guide = "Film is suitable for adults only, with no one aged 17 and under admitted";
            break;
        default:
            guide = "invalid";
    }
    console.log ("The movie " + movie + " With rating " + rating);
    console.log ("The audience rating guideline is " + guide );