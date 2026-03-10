console.log("############################");
console.log("IIFE");
console.log("############################");
(function () {
  console.log("Website Loaded");
})();

(function () {
  let price = 1000;
  let discount = 20;
  let discountAmount = (price * discount) / 100;
  let finalPrice = price - discountAmount;

  console.log("Original Price:", price);
  console.log("Discount:", discount + "%");
  console.log("Price after Discount:", finalPrice);
})();
console.log("############################");
console.log("          FUNCTION");
console.log("############################");

// 1. Greet User
function greetUser(name) {
  const message = `Welcome to Stackly, ${name}`;
  console.log(message);
}
greetUser("Venkatesan");

// 2.Calculate Salary
function calculateSalary(basic, bonus) {
  let totalSalary = basic + bonus;
  return totalSalary;
}

let salary = calculateSalary(25000, 2000);
console.log("Total Salary:", salary);

// 3.Check Even ot Odd
function EvenOrOdd(number) {
  if (number % 2 === 0) {
    return "Even";
  } else {
    return "Odd";
  }
}
let Numbertype = EvenOrOdd(16);
console.log("Number is:", Numbertype);

// 4. Find Maximum Number
function findMax(a, b, c) {
  let max = a;
  if (b > a) {
    max = b;
  }
  if (c > max) {
    max = c;
  }
  return max;
}
let largestNumber = findMax(26, 54, 12);
console.log("Largest Number:", largestNumber);

// 5. Calculate GST(18%)
function calculateGst(price) {
  let gst = price * 0.18;
  let finalPrice = price + gst;
  return finalPrice;
}
let gstPrice = calculateGst(1245);
console.log("Price with GST:", gstPrice);

// 6.Login Check
function login(username, password) {
  if (username === "admin" && password === "1234") {
    return "Login Succesfull";
  } else {
    return "Invalid Username or Password";
  }
}
let checkLogin = login("admin", "1234");
console.log(checkLogin);

console.log("############################");
console.log("     DEFAULT PARAMETER");
console.log("############################");

// 1.Create Employe
function createEmployee(name, role = "Trainee") {
  console.log("Employee Name:", name);
  console.log("role:", role);
}
createEmployee("Venkatesan");
createEmployee("Naveen Kumar", "Senior Developer");

// 2.Discount
function calculateDiscount(price, discount = 30) {
  let discountAmt = (price * discount) / 100;
  let finalAmt = price - discountAmt;
  return finalAmt;
}
console.log("Price after discount:", calculateDiscount(1000));
console.log("Price after discount:", calculateDiscount(1000, 10));

//3.Order Food
function orderFood(item, Quantity = 1) {
  console.log("item:", item);
  console.log("Quantity:", Quantity);
}
orderFood("Chicken Rice");
orderFood("Fried Checken", 5);

console.log("############################");
console.log("          SCOPE");
console.log("############################");

// 1.Global Scope VAriable
var company = "Stackly";

function showCompany() {
  console.log("Company Name:", company);
}
showCompany();

// 2.Block Scope Variable
function EmployeeDetails() {
  var department = "Software Development";
  let name = "Venkatesan";
  const company = "Stackly";
  //Accessing inside the Function
  console.log("Department:", department);
  console.log("Employee Name:", name);
  console.log("Company:", company);
}
EmployeeDetails();

// if we try to access the variables like department,name,company from
// outside of the function this will cause an error.
// console.log(department);
// console.log(name)
// console.log(company)

//  3.Function Scope Variable
function testFunctionScope() {
  const message = "This is inside the function";
  console.log(message);
}
testFunctionScope();
// console.log(message);
//  here we are call the variable For outside
// testFunctionScope function this will thow an error.

console.log("############################");
console.log("          HOISTING");
console.log("############################");

console.log("---1.VAR HOISTING---");

console.log(" name before declaration:", employeeName);
var employeeName = "Venkatesan";
console.log("name after declaration:", employeeName);

console.log("---1.LET HOISTING---");

// console.log("Project before declaration:",projectName);
// if you try to access here
// index.js:149 Uncaught ReferenceError: Cannot access 'projectName' before initialization

let projectName = "Email Application";
console.log("project after declarationbn:", projectName);

console.log("3. FUNCTION HOISTING");

showMessage(); // here calling a function before declaration
function showMessage() {
  console.log("function executed succesfully before declaration");
}

console.log("############################");
console.log("       FUNCTION TYPES");
console.log("############################");

//  1.Named Function
function showEample() {
  console.log("NAmed Function");
}
showEample();

// 2.Anonymous Function

let multiplyNumber = function (a, b) {
  return a * b;
};

let result = multiplyNumber(5, 6);
console.log("Multiplication Of Numbers:", result);

//3.Arrow Function

const Square = (num) => {
  return num * num;
};

let value = Square(8);
console.log("Square of Number:", value);

console.log("############################");
console.log("CALLBACK & HIGHER ORDER FUNCTIONS");
console.log("############################");

// 1.CALLBACK
function processData(callback) {
  console.log("Processing data....");
  callback();
}
function showResult() {
  console.log("CallBack Function executed");
}
processData(showResult);

// 2. Higher Order Function
function addNumbers(a, b) {
  return a + b;
}
function subtractNumbers(a, b) {
  return a - b;
}
function calculate(a, b, action) {
  let result = action(a, b);
  return result;
}

let addition = calculate(12, 8, addNumbers);
console.log("Addition Result:", addition);
let substraction = calculate(20, 5, subtractNumbers);
console.log("Subtraction Result:", substraction);

// 3.Callback after calculation

function calculation(a, b, callback) {
  let result = a + b;
  console.log("Calculation Result:", result);
  callback();
}

function taskComplet() {
  console.log("Task Completed");
}

calculation(23, 43, taskComplet);

// 4. Function accepting callback to print user data

function userData(callback) {
  let user = {
    name: "Venkatesan",
    role: "Software Developer",
    company: "Stackly",
  };
  callback(user);
}
function showUser(user) {
  console.log("User Name:", user.name);
  console.log("Role:", user.role);
  console.log("Company:", user.company);
}
userData(showUser);

console.log("############################");
console.log("CURRYING");
console.log("############################");

// 1.Curried Addition

function add(a) {
  return function (b) {
    return function (c) {
      return a + b + c;
    };
  };
}

let sum = add(5)(14)(6);
console.log("Sum:", sum);

// 1.Curried Multiply

function multiply(a) {
  return function (b) {
    return function (c) {
      return a * b * c;
    };
  };
}

let multiplyResult = multiply(6)(5)(6);
console.log("Multiply:", multiplyResult);

console.log("############################");
console.log("GENERATOR FUNCTIONS");
console.log("############################");

// 1. 3 random discount coupons

function* coupons() {
  yield "SAVE10";
  yield "WELCOME20";
  yield "FESTIVE30";
}

let coupon = coupons();
console.log("Coupon 1:", coupon.next().value);
console.log("Coupon 2:", coupon.next().value);
console.log("Coupon 3:", coupon.next().value);

// 2. 3 Motivational message
function* motivation() {
  yield "Keep Learning new technologies!";
  yield "Consistency makes great developer!";
  yield "The magic you are looking for is in the work you are avoiding!";
}
let motiveMessage = motivation();

console.log("Meaages 1:", motiveMessage.next().value);
console.log("Meaages 2:", motiveMessage.next().value);
console.log("Meaages 3:", motiveMessage.next().value);

console.log("############################");
console.log("SPREAD OPERATOR");
console.log("############################");

// 1.Merge two array

let array1 = [1, 2, 3, 4];
let array2 = [5, 6, 7, 8];

let mergeArray = [...array1, ...array2];
console.log("Merged Array:", mergeArray);

// 2.Clone array using spread

let original = [10, 20, 30];
let clone = [...original];
console.log("Original Array:", original);
console.log("Cloned Array:", clone);

// 3. Merge two object

let user = { name: "Venkatesan" };
let role = { role: "Developer" };

let mergeObject = { ...user, ...role };
console.log("Merged Object:", mergeObject);

console.log("############################");
console.log("REST OPERATOR");
console.log("############################");

function sumAll(...numbers) {
  let total = 0;

  for (let num of numbers) {
    total += num;
  }
  return total;
}
let totalSum = sumAll(12, 43, 56, 77, 38);
console.log("Total Sum:", totalSum);

// 2. First argument and rest aeperately

function showArguments(first, ...rest) {
  console.log("First Argument:", first);
  console.log("Rest Arguments:", rest);
}
showArguments("Java", "JavaScript", "Sql", "React Js", "Html", "Css");

// Total bill from multiple prices

function calculateBill(...prices) {
  let total = 0;
  for (let price of prices) {
    total = total + price;
  }
  return total;
}
let totalBill = calculateBill(234, 543, 123, 478);
console.log("Total Bill:", totalBill);

console.log("############################");
console.log("DESTRUCTURING");
console.log("############################");

//  1.Destructure array

let numbers = [10, 20, 30, 40];
let [a, b, c, d] = numbers;
console.log("Value of a:", a);
console.log("Value of b:", b);
console.log("Value of c:", c);
console.log("Value of d:", d);

//  2.Destructure Object

let employee = {
  name1: "Venkatesan",
  role1: "Developer",
  salary1: 40000,
};

let { name1, role1, salary1 } = employee;
console.log("Employee Name:", name1);
console.log("Role:", role1);
console.log("Salary:", salary1);

//  3.Extract first and last element

let values = [1, 2, 3, 4, 5, 6, 7, 8, 9];
let [first, , , , , , , , last] = values;
console.log("First Element:", first);
console.log("Last Element:", last);

//  4. Nested array

let nestedArray = [1, 2, [3, 4]];

let [x, y, [z, q]] = nestedArray;
console.log("Value of x:", x);
console.log("Value of y:", y);
console.log("Value of z:", z);
console.log("Value of q:", q);

console.log("############################");
console.log("ARRAY MANIPULATION");
console.log("############################");

//  1. push,pop,shift,unshift

let actions = [1, 2, 3, 4, 5];
console.log("Original Array:", actions);

// push
actions.push(6);
console.log("After push:", actions);

// pop

actions.pop();
console.log("After pop:", actions);

// shift

actions.shift();
console.log("After shift:", actions);

// unshift

actions.unshift(1);
console.log("After unshift:", actions);

//  2.Splice() replace element
let valuess = [1, 2, 3, 40, 50, 6];
console.log("Original Array:", valuess);

valuess.splice(3, 2, 4, 5);
console.log("Updated Array:", valuess);

console.log("--------------------------------------------------------------")
