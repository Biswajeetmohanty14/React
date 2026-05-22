

//window.getOutput = getOutput; // window is the global object . It is the bypass method or we can say Dunki(movie) method.


import age from "./import.js";

// console.log(age(2001));

let btn = document.getElementById("btn");
btn.addEventListener("click", getOutput);

function getOutput() {
  let curr_age = age(2006);
  alert(`My current age is: ${curr_age}`);
}


//window.getOutput = getOutput; // window is the global object . It is the bypass method or we can say Dunki(movie) method.