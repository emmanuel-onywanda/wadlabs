/**let age =20;
//var course ="BBIT";
//const university ="Strathmore University";
//an external js file (.js)(.css)(.html)
// variables and types
// scope (const & let are block scoped, )var is global
//let age =22;
//ar course ="BCIS";
//const university ="Strathmore University";

//age=40;
//course="BBA";

//if(true){
    //let time ="1:30";
//var day ="4th";
    //const year =2026;
}
//console.log(time);
console.log(day);
console.log(year);*/

/** @param{int} length
*@param{int}width
*@returns area 
 */  


// function definition
function calculateArea(length, width){
    if(length ==null){
        console.log('height missing!')
    }else if (width == null){
        console.log('width missing!')
    } else{ 
        let area = length * width;
    return area;

    }
    
    //console.log("Function calculateArea ");
    //alert("Function called/ executed");
}
// returning a value is not printing out
// function call executtion called
console.log(calculateArea(20,3));// a function call
console.log(calculateArea(20));
console.log(calculateArea());
// function expression
const add = function( number1, number2){
    return number1 + number2;
}

console.log(add(4,2));

// arrow function
const multiply = (x, y) => x * y;
console.log(multiply(4,2));

/** Javascript Arrays (related) */
const scores = [45, 56, 67, 67, 78];

// access array_name[index]

//78
console.log(scores[4]);
//67
console.log(scores[3]);
//67
console.log(scores[2]);
//56
console.log(scores[1]);
//45
console.log(scores[0]);

let student_names = ["Joshua","Micheal","Bethel","Josiah"];
// print out Joshua
console.log(student_names[0]);

let governors =[
    [ 47,"J.S"],
    [1, "A.S"],
    [21,"I.K"]
];
console.log("The governor of county", governors[0][0],"is",governors[0][1]);

// map (perform an operation on each element)
 let doubled = scores.map(x=> x*2); // multiply each score by 2
console.log(doubled);

// array Properties
//  The class has j students (student_names)
console.log("The class has ", student_names.length , " students");


// Kenya has b governors
console.log("Kenya has ", governors.length , " governors");

// for loop 
for( let index in scores){
    console.log(scores[index]);
} 
/** they have the same output */
// for of 
for ( let score of scores){
 console.log(score);
}
/** gives same output */
// forEach 
scores.forEach (function (score){
    console.log("score: ", score);
});

// Objects in Java Script
const student ={
      name : "Barbie" ,
      age: 20,
      passed : true,
      grade : "A",
      "admission number": 111111,
      course: "BBIT",
      group : "2A",
      attendance : 20,
      addAttendance : function (){
        // this.attendance += 1;
        this.attendance = this.attendance + 1;
      }
};

// accessing items 
//student name 
console.log( "My name is", student.name, student["admission number"], " I am ", student.age ,"years old");

student.addAttendance();
console.log( "My attendance is ", student.attendance ,"hours");

// array of objects
let bbit_2a_students=[
    { adm: 223251 , name: "Blessing"},
    { adm: 192977 , name: "Rayan"},
    { adm: 215232 , name: "Holly"},
    { adm: 779291 , name: "Peepa"}
];

// print out names using FOREACH
bbit_2a_students.forEach(function(student){
    console.log(student.name); 
});
//@TO DO : Show looping of objects
// getting the keys of an object as an array
console.log( Object.keys(student));
// getting the values of an object as an array
console.log( Object.values(student));
// getting the keys and values of an object as an array
console.log( Object.entries(student));
/**Object.keys(student).forEach(function(key){
    console.log(key + ": " + student[key]);
}); */

/** DOM- Document Object Model(Tree- like structure) its an interface in which we can access different elements of our page */
console.log(document);
console.log(document);
// Elements on our page(variables)
const heading = document.querySelector("#mainHeading");
console.log(heading);
const previewImage = document.querySelector("img");
console.log(previewImage);
const aboutSection = document.getElementById('about');

//all sections
const allSections = document.querySelectorAll('section');
console.log(allSections);

const allNavLinks = document.querySelectorAll("nav a");
console.log(allNavLinks);

//getting an element
let aboutParagraph = document.querySelector("#about p");

//change its text
aboutParagraph.textContent = "This text was changed";

// changing css
aboutParagraph.style.color= "blue";

// setting/settter - updating page from js
// via the DOM document Object Model

previewImage.setAttribute("title","New Title of Image");
previewImage.setAttribute("alt","New alternate text for the image");
// observing the change
console.log(previewImage.alt);
console.log(previewImage.title);

// Event Handling - Events (user events - click , scrol key events)
// get the element of interest - button with an Id of changeTextBtn
let changeTextBtn = document.querySelector("#changeTextBtn");
let demoText = document.querySelector("#demoText");
// we are handling the click event for the button with an id of changeTextBtn
changeTextBtn.addEventListener("click", function(event){
    console.log("someone clicked me!");
    demoText.textContent = "I changed when you clicked me";
    demoText.style.color = "pink";
    demoText.style.fontSize = "16px";
});
// use Case 2 
let highlightSectionsBtn = document.querySelector("#highlightSectionsBtn");
highlightSectionsBtn.addEventListener("click", function(event){
    // one
    document.querySelector("#about").classList.toggle("section-highlight");
    //highlight all the sections
    //document.querySelectorAll("section").classList.toggle("section-highlight");
    
    document.querySelectorAll("section").forEach(function(section){
        section.classList.toggle("section-highlight");
    });
    
});


// get the textbox with id nameInput
document.querySelector("#nameInput").addEventListener("input",function(event){
    document.querySelector("#nameOutput").textContent = "Hello " + document.querySelector("#nameInput").value +"!";
});

//use case 4 - character counter
let gtaCommentTextArea = document.querySelector("#commentInput");
let charCountParagraph = document.querySelector("#charCount");

gtaCommentTextArea.addEventListener("input",function(e){
    // code goes here a.k.a what will be executed when the event happens
    //console.log("typing...");
    let numberOfChars = gtaCommentTextArea.value.length;
    //console.log("number of Characters: ", numberOfChars);
    //update the Paragraph
    charCountParagraph.textContent = "Characters :" + numberOfChars;

    //prevent the user from typing over 12 characters
    if(numberOfChars >=12){
        //prevents the default behaviour of the event
        //e.preventDefault();
        gtaCommentTextArea.readOnly = true;
    }else{
        // updtae the paragraph
        charCountParagraph.textContent = "Characters :" + numberOfChars;    }
        // number of words
    });

    //use case 5 - keyboard EventSource
    let keyOutputParagraph = document.querySelector("#keyOutput");
    // the event listener
    // when you press a key anywher on the page
    // weve attached it to the entire page not just one element
    document.addEventListener("keydown",function(event){
        // uddating the paragraph
        keyOutputParagraph.textContent =" You Pressed : " +event.key;
    });
    // case 6a todo list , wish list adding
    let wishListInput = document.querySelector("#wishlistInput");
    let wishListButton = document.querySelector("#wishlistForm button");
    let wishListItems = document.querySelector("#wishlistItems");
    
    wishListButton.addEventListener("click", function(event){
        //prevent form from being submitted
        event.preventDefault();
        // read whatever is in wishlist INPUT
        let wishListInputValue = wishListInput.value;
        console.log(wishListInputValue);
        //update the list if the wishListInputValue != null
    if (wishListInputValue!= ""){
        //console.log(wishListInputValue);
        let li = document.createElement("li");
        let button = document.createElement("button");
        button.textContent = "Delete";
        li.textContent = wishListInputValue;
        li.appendChild(button);

        // we append the list to the ul
        wishListItems.appendChild(li);
        //finally we clear what the user typed in the input field
        wishListInput.value ="";
    }

    });