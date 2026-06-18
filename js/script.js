let age = 20;
var course = "BBIT";
const university = "Strathmore University";  

// Fixed scope: Declare variables outside if you need them outside
let time;
let day;
let year;

if (true) {
    time = "11:30";
    day = "4th";
    year = 2026;
}
console.log(time); 
console.log(day); 
console.log(year);

function calculateArea(length, width) {
    if (length == null) {
        console.log("length is not defined");
        return;
    }
    if (width == null) {
        console.log("width is not defined");
        return;
    }
    let area = length * width;
    return area;
}

console.log(calculateArea(20, 3));  // one output 60
console.log(calculateArea(20));     // one output width missing!
console.log(calculateArea());       // height missing! or??

/*Javascript Arrays */
const scores = [26, 56, 58, 69, 82];

//access array_name[index]
//82
console.log(scores[4]);
//69
console.log(scores[3]);
//26
console.log(scores[0]);

let student_name = ["Odhiambo", "Onywanda", "Moretti", "Kiprotich"];
//Print out kiprotich
console.log(student_name[3]);

let governors = [
    [47, "Johnson Sakaja"],
    [1, "Abdullswamad Sherrif"],
    [21, "Irungu Kang'ata"]
];
//printing out governor of county number one
console.log("The governor of county number: ",governors[1][0], "is ",governors[1][1]);

//map(perform an operation on each element)
let doubled = scores.map(x => x * 2);//multiply each score by 2
console.log(doubled);

//properties
//the class has j students (student_names)
console.log("The class has ", student_name.length, "students");

//kenya has b govenors
console.log("Kenya has ", governors.length, "Governors");

//for in
for(let index in scores){
    console.log(scores[index]);
}
//for of
for(let score of scores){
    console.log(score);
}
//forEach
scores.forEach(function(score){
    console.log("score: ", score);
});

const student = {
    name: "Alice",
    age = 20,
    passed: true,
    grade: 'A',
    "Admission number ": 220890,
    course: "BBIT",
    group: "2A",
    attendance: 20,
    addAttendance: function(){
        this.attendance += 1;
    }
};

//accessing items
//student name
console.log('My name is',
    student.name," from ",
    student["Admission number"],
    " university"
);


//a method in the object
student.addAttendance(); //add attendance by 1 
console.log(student.attendance); //21

//array of objects
let student = [
    {adm: 223252, name: "Blessing"},
    {adm: 192977, name: "Ryan"},
    {adm: 183380, name: "Ambrose"},
    {adm: 2204941, name: "neema"}
];
//print out the name of all students in bbit_2b using a loop
student.forEach(function(student){
    console.log(student.name);
});

//getting the keys of an object as an array
console.log(student.keys())

//getting the values of an object as an array
console.log(student.values().toArray())

//getting both keys and values of an object as an array
console.log(student.entries().toArray())

//DOM - Document Object Model
console.log(Document);
console.log(Document);

//elements on our page(variables)
const heading = Document.querySelector(#mainHeading);
console.log(heading);
const previewImage = Document.querySelector("img");
console.log(previewImage);
const aboutSection = Document.getElementById('about');
console.log(aboutSection);

//all the sections
const allSections = Document.querySelectorAll('section');
console.log(allSections);

const allNavLinks = Document.querySelectorAll('nav a');
console.log(allNavLinks);

//getting an element
let aboutParagraph = document.querySelector("#about p");

//change its text 
aboutParagraph.textContent = "this was changed !";
aboutParagraph.style.color = "red";

//setting-setter - udpdating the page from js

//via the DOM
previewImage.setAttribute("title", "New Title of Image");
previewImage.setAttribute("alt", "New alternative text for the image");
console.log(previewImage.alt);
console.log(previewImage.title);

//Event Handling- Events (user events - button key events,scroll)

//get the element of interest - button with an id of changeTextBtn 
let changeTextBtn = document.querySelector("#changeTextBtn");
let demoText = document.querySelector("#demoText");

//we are handling the click event for the button with an id of the changeTextBtn
changeTextBtn.addEventListener("click", function(event){
    console.log("someone clicked me!")
    demoText.textContent = "I have been changed when you clicked";
    demoText.style.color = "orange";
    demoText.style.fontSize = "16px";
});

//use case 2 
let highSelection = document.querySelector("#highlightBtn");
highSelection.addEventListener("click", function(event){
    //one
    document.querySelector("#about").classList.toggle("section-highlight");

    //highlight all the sections
    //document.querySelectorAll("section").classlist.toggle("section-highlight");
    document.querySelectorAll("section").forEach(function(section){
        section.classList.toggle("section-highlight");
    
    });

});

// get the textbox with id name input
document.querySelector("#nameInput").addEventListener("input");
document.querySelector("#nameInput").addEventListener("input",function(Event){

    document.querySelector("#nameOutput").textContent =
    "Hello "+ document.querySelector("#nameInput").value + "!";
});