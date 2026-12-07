
let name = prompt("Enter Your Name: ");
let rollno = prompt("Enter Your Roll Number: ");
let htmlmarks = prompt("Enter Your HTML Marks: ");
let cssmarks = prompt("Enter Your CSS Marks: ");
let jsmarks = prompt("Enter Your JavaScript Marks: ");

let total = Number(htmlmarks) + Number(cssmarks) + Number(jsmarks);
let parcentage = (total / 300) * 100;

if (parcentage >= 80) {
    alert ("Your Grade is A+");
    if (parcentage >= 90) {
        alert("You Are Excellent.");
    }
    else {
        alert("We Will give you trophy.");
    }
}

else if (parcentage >= 70) {
    alert ("Your Grade is A");
}
else if (parcentage >= 60) {
    alert ("Your Grade is B");
}
else {
    alert (name + " Your Grade is Fail.");
}
alert("Name: " + name + " \nRoll Number: " + rollno + " \nTotal Marks: " + total + "/300" + " \nPercentage: " + parcentage + "%");



// let name = prompt("Enter Your Name: ");
// let cnic = prompt("Enter Your CNIC: ");
// let age = prompt("Enter Your Age: ");

// if (name && cnic && age >= 18) {
//     alert("Your Are Find For identity.");
//     if (age >= 50) {
//         alert("You Are Old.");
//     }
//     else {
//         alert("You Are Young.");
//     }
// }
// else {
//     alert("You Are Not Find For identity.");
// }

// Result Web Development