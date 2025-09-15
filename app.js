var studentNamesLiteral = [];

var studentNamesObject = new Array();

var stringArray = ["Apple", "Banana", "Cherry"];

var numberArray = [10, 20, 30, 40];

var booleanArray = [true, false, true];

var mixedArray = ["Text", 123, true, null, undefined];

var qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];
document.write("<h2>Qualifications:</h2>");
document.write("<ol>");
for (var i = 0; i < qualifications.length; i++) {
    document.write("<li>" + qualifications[i] + "</li>");
}
document.write("</ol>");



// Store student names
var studentNames = new Array("Michael", "John", "Tony");

// Store student scores
var studentScores = new Array(320, 230, 480);

// Total marks for each student
var totalMarks = 500;

// Display scores and percentages
document.write("<h1>Student Scores and Percentages</h1>");
var i = 0;
while (i < studentNames.length) {
    var name = studentNames[i];
    var score = studentScores[i];
    var percentage = (score / totalMarks) * 100;
    document.write("Score of " + name + " is " + score + ". Percentage: " + Math.round(percentage) + "%<br>");
    i++;
}


// Initialize an array with color names
var colors = new Array("Red", "Green", "Blue");
document.write("<h1>Array of Colors Manipulation</h1>");
document.write("Initial array: " + colors + "<br>");

// a. Add color to the beginning
var colorToAddBeginning = prompt("Enter a color to add to the beginning:");
colors.unshift(colorToAddBeginning);
document.write("Array after adding to beginning: " + colors + "<br>");

// b. Add color to the end
var colorToAddEnd = prompt("Enter a color to add to the end:");
colors.push(colorToAddEnd);
document.write("Array after adding to end: " + colors + "<br>");

// c. Add two more colors to the beginning
colors.unshift("Yellow", "Orange");
document.write("Array after adding two more to beginning: " + colors + "<br>");

// d. Delete the first color
colors.shift();
document.write("Array after deleting the first color: " + colors + "<br>");

// e. Delete the last color
colors.pop();
document.write("Array after deleting the last color: " + colors + "<br>");

// f. Add color at a specific index
var indexToAdd = parseInt(prompt("Enter the index where you want to add a color:"));
var colorToInsert = prompt("Enter the color name to add:");
colors.splice(indexToAdd, 0, colorToInsert);
document.write("Array after adding color at specific index: " + colors + "<br>");

// g. Delete color(s) from a specific index
var indexToDelete = parseInt(prompt("Enter the index from where you want to delete color(s):"));
var numberOfColorsToDelete = parseInt(prompt("Enter the number of colors to delete:"));
colors.splice(indexToDelete, numberOfColorsToDelete);
document.write("Array after deleting color(s) from specific index: " + colors + "<br><br>");


var scores = [320, 230, 480, 120];
scores.sort(function(a, b) {
  return a - b;
});


var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar", "<br><br>"];
var selectedCities = [];
selectedCities = cities.slice(0, 3); // Copies the first 3 elements

var arr = ["This ", " is ", " my", " cat"];
var resultString = arr.join("");



var arr = ["This ", " is ", " my", "cat"];
var resultString = arr.join("");
console.log(resultString);

var fifoArray = [];
fifoArray.push("keyboard");
fifoArray.push("mouse");
fifoArray.push("printer");
fifoArray.push("monitor");
var firstItem = fifoArray.shift(); // "keyboard"
var secondItem = fifoArray.shift(); // "mouse"
var thirdItem = fifoArray.shift();  // "printer"
var fourthItem = fifoArray.shift(); // "monitor"

var devices = [];
devices.push("keyboard");
devices.push("mouse");
devices.push("printer");
devices.push("monitor");
// Option 1: Iterating backward
for (var i = devices.length - 1; i >= 0; i--) {
  document.write("Out: " + devices[i] + "<br>");
}

// Option 2: Using reverse() - This modifies the original array
// devices.reverse();
// for (var i = 0; i < devices.length; i++) {
//   document.write("Out: " + devices[i] + "<br>");
// }

var brands = ["Samsung", "Motorola", "Nokia", "Sony", "Haier"];
document.write("<select>");
for (var i = 0; i < brands.length; i++) {
  document.write("<option value='" + brands[i].toLowerCase() + "'>" + brands[i] + "</option>");
}
document.write("</select>");

