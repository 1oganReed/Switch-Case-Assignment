const prompt = require('prompt-sync')();

let file = prompt("Enter file extension (.js, .py, .java, .cpp, .html) : ")
let language = 0;
    switch(file){
        case ".js":
            language = "JavaScript";
            break;
        case ".py":
            language = "Python";
            break;
        case ".java":
            language = "Java";
            break;
        case ".cpp":
            language = "C++";
            break;
        case ".html":
            language = "HyperText Markup Language";
            break;
        default:
            language = "invalid";

    }
    console.log("The file extension " + file);
    console.log("The programming language name is " + language)