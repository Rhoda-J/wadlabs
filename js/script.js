//an external js file (.js) (.css) (.html)

//variables and types

let age=20
const university = "Strathmore University";
var course ="BBIT"

// re-declared
let age = 30
//const university="UoN"
//var course="ICS"


// re-assigned
//university = "UoN"

// scope (const, let - block) var, global

// function definition
// year =2026;

/**
 * 
 * @param {int} height
 * @param {int} width
 * @returns {int} area
 */
function calculateArea(height, width){
    if(height== null){
        console.log('height missing!')
    } else if(width == null){
        console.log('width missing!')
    }else{
       area = height * width;
    return area;
    }
    //console.log("function calculateArea")
    //alert("Function called/executed");
}
//return a value is NOT printing out
// execution - called
console.log(calculateArea(20,3) ) //one output 60
console.log( calculateArea(20) ) //one output width
console.log( calculateArea() ) // height missing or??

//function expression
const add = function(number_1, number_2){
    return number_1 + number_2;
}
console.log( add(4, 2) )

// arrow functions
const subtract = (x, y) => x * y;
    
console.log(subtract(2,5));
