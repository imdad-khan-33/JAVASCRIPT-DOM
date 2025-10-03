// const product = {
//     title:"string",
//     rating:4,
//     offer: 5,
//     price:1750
    
// }

// console.log(product);



// let a = 6;
// let b = 5;

// let cond1 = a>b;
// let cond2 = a<b;
// console.log(cond1 && cond2); ////logical and operator

// console.log(cond1 || cond2); /////logical or operator
   
// console.log(! cond1); ////not operator



// let mod  = 'dark';
// let color = ''

// if(mod === 'dark'){
//     color ='black'
// }else{
//     color = 'white'
// }


// console.log(color);

// ////conditional operatoer

// let age = 25;

// age>= 18 ? "allow" : " not  alooweed"

// console.log(age);


// let data = prompt("enter a number of 5")

// if(data % 5=== 0 ){
//     console.log("multiple of 5");
    
// }else{
//    console.log("not multipe of 5");
   
// }

// let score = Number(prompt("Enter a number"));
// let grade;

// if (score > 90 && score <= 100) {
//   grade = 'A';
// } else if (score >= 70 && score <= 89) {
//   grade = 'B';
// } else if (score >= 60 && score <= 69) {
//   grade = 'C';
// } else if (score >= 50 && score <= 59) {
//   grade = 'D';
// } else if (score >= 40 && score <= 49) {
//   grade = 'F';
// } else {
//   grade = 'Invalid Score';
// }

// console.log("Your grade is:", grade);
 



// for (let i = 0; i<= 9 ; i++){
//   console.log("loop started");
  
// }
// console.log("loop ended");



/// while loop

// let i = 10;

// while(i<5){
//     console.log("loop started");
//     i++;
// }


/// for of loop

let software = ["java","python","c++","javascript"]


for (let item of software){
  console.log(item);
  
}

/// for in loop

let person = {
  name :"imdad",
  age: '23',
  city: "peshawar",
}

 for(let key in person){
 

 }



 ////print even numbers between 1 to 20


//  for(let i = 0; i<30;  i++){
//   if(i % 2 !== 0 ){
//     console.log(i);
//   };
  



 ///games
 

//  let number  = 5;
//  let userinput = prompt ("enter a number between 1 to 10");

//  while(userinput != number){
//   userinput  = prompt("try again");
//  }
// console.log("congratulations you win");



let obj = {
  name: "imdad",
  age: 23,
  city: "peshawar"
}

let out = `my nam is ${obj.name} and my age is ${obj.age}`
console.log(out);




const data = "imdad";
const data2 = "deve"
console.log(data + data2);



// let fullname = prompt("enter your fullnmae without spaces")
// let name = "@" + fullname  + fullname.length ;
// console.log(name);


let sub = ['bio',"chem",'maths','eng','physic']

 for (let i = 0 ; i < sub.length ; i++ ){
  console.log(sub[i].toUpperCase());
  
 }


 let marks  = [22,46,66,33,22,11,211]
 let sum = 0;

 for (let val of marks){
  sum = sum + val
 }
 console.log(sum);
 

  let items = [223,436,632,223,242,114,411]
  let i = 0;

  for(let i = 0; i<items.length ; i++){
    let offer = items[i] * .10;
    items[i] = items[i] - offer;
  
    
  }

console.log(items);

  

const arr = ["apple","mango","banana","orange"]

console.log(arr.slice(1,3));






// console.log(itCompanies.shift());   
// console.log(itCompanies); 

let itCompanies = ["Google", "Amazon", "Microsoft", "Apple", "Facebook"];

  let res =  itCompanies.splice(2,1 , "tiktok")
  console.log(res);
  
console.log(itCompanies);






/////dom ====>

//   let div = document.querySelector("#box")
//   console.log(div.innerHTML);

//   let cont =  div.getAttribute('id')
//   console.log(cont);
  
//  let div1 = document.querySelector('.oldcont');
// div1.setAttribute("class", "newcont");
// console.log(div1); 



// let btn = document.createElement("button")
//   btn.innerText = "click me!"

// btn.style.color = "black";
// btn.style.backgroundColor = "white"

//  document.querySelector('body').prepend(btn)



let btn = document.createElement("Button")
btn.innerText = "click me!"

let col = btn.style.color = "blue"
let co12 = btn.style.backgroundColor = "white"

 document.querySelector("body").prepend(btn)



//////counter app in js code 


let count  = 0 ;

let display = document.getElementById("count");

document.getElementById("inc").onclick = ()=>{
  count++;
  display.innerText  =  count;
}


document.getElementById("dec").onclick = ()=>{
  count--;
  display.innerText = count;
}




//////todo list in js dom ///===


const input = document.getElementById("task");
const btn2 = document.getElementById("add");
const list = document.getElementById("list");

btn2.addEventListener("click", () => {

  if (input.value.trim() !== "") {
    let li = document.createElement("li");
    li.innerText = input.value;
    list.appendChild(li);
    input.value = ""; 
  } else {
    alert("Please enter a task before adding!");
  }
});





/////change mode 
 

let btn3 = document.getElementById("mode");
let body = document.querySelector("body");
let currmode = "light";

btn3.addEventListener("mouseover", () => {
  if (currmode === "light") {
    currmode = "dark";
    body.classList.remove("white");
    body.classList.add("dark");
  } else {
    currmode = "light";
    body.classList.remove("dark");
    body.classList.add("white");
  }
  console.log(currmode);
});

 

