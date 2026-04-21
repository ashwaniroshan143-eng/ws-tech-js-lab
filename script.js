// 1
function greet() {
    console.log("Hello JavaScript");
}

// 2
function square(n) {
    return n * n;
}

// 3
function add(a, b) {
    return a + b;
}

// 4
function isEven(num) {
    return num % 2 === 0;
}

// 5
function sayName(name) {
    alert("Welcome " + name);
}

// 6
function areaOfRectangle(length, width) {
    return length * width;
}

// 7
function maxOfTwo(a, b) {
    return a > b ? a : b;
}

// 8
function convertToUpper(text) {
    return text.toUpperCase();
}

// 9
function calculateBill(price, quantity) {
    return price * quantity;
}

// 10
function grade(marks) {
    if (marks >= 75) return "A";
    else if (marks >= 50) return "B";
    else return "C";
}

// 11
const multiply = (a, b) => a * b;

// 12
const isPositive = (num) => num > 0;

// 13
const cube = (n) => n * n * n;

// 14 (Button Time)
function showTime() {
    document.getElementById("time").innerText = new Date().toLocaleTimeString();
}

// 15 (Textbox Alert)
function showInput() {
    let val = document.getElementById("inputBox").value;
    alert(val);
}

// 16 (Change Color)
function changeColor() {
    document.getElementById("box").style.backgroundColor = "blue";
}

// 17 (Validate Name)
function validateName() {
    let name = document.getElementById("name").value;
    if (name === "") {
        alert("Name cannot be empty");
        return false;
    }
    return true;
}

// 18 (Show Message in Div)
function showMessage(msg) {
    document.getElementById("message").innerText = msg;
}

// 19 (Employee Form Validation)
function validateForm() {
    let name = document.getElementById("empName").value;
    let email = document.getElementById("empEmail").value;

    if (name === "" || email === "") {
        alert("All fields required");
        return false;
    }
    alert("Form Submitted");
    return true;
}

// 20 (Largest in Array)
function largest(arr) {
    return Math.max(...arr);
}

// 21 (Reverse String)
function reverseString(str) {
    return str.split("").reverse().join("");
}

// 22 (Count Vowels)
function countVowels(str) {
    return str.match(/[aeiou]/gi)?.length || 0;
}

// 23 (Factorial)
function factorial(n) {
    let fact = 1;
    for (let i = 1; i <= n; i++) {
        fact *= i;
    }
    return fact;
}

// 24 (Filter Even Numbers)
function filterEven(arr) {
    return arr.filter(num => num % 2 === 0);
}