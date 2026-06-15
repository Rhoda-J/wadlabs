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
/*Javascript Arrays(related)*/
//An array is an ordered list of values stored in a single variable.
const scores=[45,56,67,80,70];
//access array_name[index]
//45
console.log(scores[0]);
//56
console.log(scores[1]);
//67
console.log(scores[2]);
//80
console.log(scores[3]);
//70    
console.log(scores[4]);

let 
students_names=["wanjiku","jebichii","otieno","toipan"];

//print out wanjiku on the console window
console.log(students_names[0]);

let
governors=[
    [47,"Johnson Sakaja"],
    [1,"Abdullswamad Sharif"],
    [21,"Irungu Kang'ata"]
]
//print out governor of county 47 as Johnson Sakaja on the console window
console.log(governors[0][1]);

//map perform an operation on each element 
scores.map(x=>x*2);//multiply each store by 2
console.log(scores);

//properties
//The class has j students(student_names)
console.log("The class has ",+students_names.length+" students");

//Kenya has b governors(governors)
console.log("Kenya has ",+governors.length+" governors");


//for 
for(let index in scores){
    console.log(scores[index]);
}

//forEach
scores.forEach(function(score){
    console.log(score);
});

const student={
    name:"wanjiku",
    age:20,
    passed:true,
    grade:'A',
    "admission number":220938,
    course:["BBIT"] ,
    group:"2A",
    attendance:20,
        addAttendance: function(){
            this.attendance+=1;
        }   
};
//accesing items
//student name
console.log('My name is ',
student.name,"from",student["admission number"],
"University"
);

//a method in the object
student.addAttendance();//add attendance by 1
console.log(student.attendance);    

//array of objects
let 
bbit_2b_students=[
    {adm:220938,name:"elsie"},
    {adm:220939,name:"murei"},
    {adm:220940,name:"gakengi"},  
    {adm:220941,name:"toti"}
];
//print out the names of the students in bbit_2b_students
bbit_2b_students.forEach(function(student){
    console.log(student.name);
});

//@TODO:Showing looping of objects

//getting the keys of an object as an array
//console.log(student.keys());
console.log(Object.keys(student));

//geting the values of an object as an array
console.log(Object.values(student));

//getting both keys and values of an object as an array
console.log(Object.entries(student));


/* DOM - Document Object Model */
console.log(document);
console.log(document);

// Elements on our page (variables)
const heading = document.querySelector("#mainHeading");
console.log(heading);
const previewImage = document.querySelector("#previewImage");
console.log(previewImage);
const aboutSection = document.getElementById("about");
console.log(aboutSection);

//all the sections
const allSections = document.querySelectorAll("section");
console.log(allSections);

const allNavLinks = document.querySelectorAll("nav a");
console.log(allNavLinks);

//getting an element
let aboutParagraph = document.querySelector("#about p");

//change its text
aboutParagraph.textContent = "This text was changed!";
aboutParagraph.style.color = "red";