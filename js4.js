
//GrretUser

function greetUser(name){
    console.log("Welcome to Stackly, " + name);
}

greetUser("Ajith");

//Salary calculaion

function calculateSalary(Basic, Bonus){
    return Basic + Bonus;
}

let totalSalary = calculateSalary(100000, 25000);
console.log(totalSalary);

// Check even odd number

function checkEvenOdd(num){
    if(num % 2 === 0){
        return "Even";
    }
    else{
        return "Odd"
    }
}
console.log(checkEvenOdd(12));

// Find Max

function findMax(a,b,c){
    if(a>b && a>c){
        return a;
    }
    else if(b>a && b>c){
        return b; 
    }
    else{
        return c;
    }
}
console.log(findMax(10,20,30));

// Calculate GST

function calculatrGST(price){
    let gst = price * 0.18;
    return price + gst;
}
console.log(calculatrGST(50000));

// login 

function login(username,password){
    if(username === "admin" && password === "1234"){
        console.log("Login successfull");
    }

    else{
        console.log("Invaid username or password");
    }
}

login("admin", "1234")

//createEmployee
function createEmployee(name, role = "Trainee"){
    console.log("Employee:", name, "Role:", role);
}

createEmployee("Ajith");


// calculateDiscount
function calculateDiscount(price, discount = 10){
    let finalPrice = price - (price * discount / 100);
    return finalPrice;
}

console.log(calculateDiscount(1000));


// orderFood
function orderFood(item, quantity = 1){
    console.log("Order:", item, "Quantity:", quantity);
}

orderFood("Pizza");

//  Global variable
let company = "Stackly";

function showCompany(){
    console.log(company);
}

showCompany();


// Block scope
if(true){
    var a = 10;
    let b = 20;
    const c = 30;

    console.log(a,b,c);
}
console.log(a); 


// Function scope

function testScope(){
    let x = 50;
    console.log(x);
}
testScope();


//var hoisting

console.log(num);
var num = 10;


// let hoisting

let test = 5;


// Function hoisting

sayHello();

function sayHello(){
    console.log("Hello");
}

// Named function

function showMessage(){
    console.log("Named Function Example");
}
showMessage();


// Anonymous function

let multiply = function(a,b){
    return a*b;
}
console.log(multiply(5,4));


// Arrow function
let square = (num) => num*num;
console.log(square(6));



// 19. processData
function processData(callback){
    console.log("Processing Data...");
    callback();
}

processData(function(){
    console.log("Callback executed");
});


// 20. calculate with callback
function add(a,b){
    return a+b;
}

function calculate(a,b,operation){
    return operation(a,b);
}

console.log(calculate(10,5,add));


// callback after calculation
function taskDone(){
    console.log("Task Completed");
}

function calculateTask(a,b,callback){
    console.log(a+b);
    callback();
}

calculateTask(5,5,taskDone);


// user data callback
function getUser(callback){
    let user = {name:"Ajith", role:"Developer"};
    callback(user);
}

getUser(function(data){
    console.log(data);
});


// curried add
function addCurried(a){
    return function(b){
        return function(c){
            return a+b+c;
        }
    }
}
console.log(addCurried(2)(3)(4));


// curried multiply
function multiplyCurried(a){
    return function(b){
        return function(c){
            return a*b*c;
        }
    }
}

console.log(multiplyCurried(2)(3)(4));

// IIFE
(function(){
    console.log("Website Loaded");
})();


//  IIFE discount
(function(price){
    let discount = price * 0.1;
    console.log("Discount Price:", price - discount);

})(1000);

//  coupon generator
function* couponGenerator(){
    yield "DISC10";
    yield "DISC20";
    yield "DISC30";
}

let coupons = couponGenerator();

console.log(coupons.next().value);
console.log(coupons.next().value);
console.log(coupons.next().value);


// motivational messages
function* motivation(){
    yield "Keep Coding";
    yield "Never Give Up";
    yield "Debug and Learn";
}

let msg = motivation();

console.log(msg.next().value);
console.log(msg.next().value);
console.log(msg.next().value);

//  merge arrays
let arr1 = [1,2,3];
let arr2 = [4,5,6];

let merged = [...arr1, ...arr2];
console.log(merged);


//  clone array
let original = [10,20,30];
let copy = [...original];
console.log(copy);


//  merge objects
let obj1 = {name:"John"};
let obj2 = {role:"Developer"};

let mergedObj = {...obj1, ...obj2};
console.log(mergedObj);

//  sumAll

function sumAll(...numbers){
    let sum = 0;
    for(let num of numbers){
        sum += num;
    }
    return sum;
}
console.log(sumAll(1,2,3,4));


//  first argument and rest
function showArgs(first,...rest){
    console.log("First:", first);
    console.log("Rest:", rest);
}
showArgs(1,2,3,4);


//  product prices
function totalBill(...prices){
    return prices.reduce((a,b)=>a+b,0);
}
console.log(totalBill(100,200,300));

// array destructuring
let numbers = [10,20,30,40];
let [a1,b1,c1,d1] = numbers;
console.log(a1,b1,c1,d1);


// object destructuring

let emp = {name:"Ajith", role:"Developer", salary:40000};

let {name,role,salary} = emp;

console.log(name,role,salary);


// first and last element

let arr = [1,2,3,4,5];

let [first,,,,last] = arr;

console.log(first,last);


// nested array
let nested = [1,2,[3,4]];
let [x,y,[z,w]] = nested;

console.log(x,y,z,w);


// push, pop, shift, unshift
let arrTest = [1,2,3,4,5];

arrTest.push(6);  
arrTest.pop();    
arrTest.shift();   
arrTest.unshift(0);

console.log(arrTest);


// splice replace
let arrReplace = [1,2,3,40,50,6];

arrReplace.splice(3,2,4,5);

console.log(arrReplace);

