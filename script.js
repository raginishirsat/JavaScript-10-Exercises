
// =====================================
// PART 1: ARRAYS
// =====================================

// Common function to read array input
function getNumbers(inputId) {
    let input = document.getElementById(inputId).value.trim();

    if (input === "") {
        return null;
    }

    let numbers = input.split(",").map(value => value.trim());

    if (numbers.some(value => value === "" || !Number.isFinite(Number(value)))) {
        return null;
    }

    return numbers.map(Number);
}


// Exercise 1: Sum of Array Numbers
function showSum() {
    let numbers = getNumbers("sumInput");

    if (numbers === null) {
        document.getElementById("sumResult").innerText =
            "Please enter valid numbers separated by commas.";
        return;
    }

    let sum = numbers.reduce((total, num) => total + num, 0);

    document.getElementById("sumResult").innerText =
        "Sum: " + sum;
}


// Exercise 2: Find Largest Number
function showLargest() {
    let numbers = getNumbers("largestInput");

    if (numbers === null) {
        document.getElementById("largestResult").innerText =
            "Please enter valid numbers separated by commas.";
        return;
    }

    let largest = Math.max(...numbers);

    document.getElementById("largestResult").innerText =
        "Largest Number: " + largest;
}


// Exercise 3: Filter Even Numbers
function showEven() {
    let numbers = getNumbers("evenInput");

    if (numbers === null) {
        document.getElementById("evenResult").innerText =
            "Please enter valid numbers separated by commas.";
        return;
    }

    let evenNumbers = numbers.filter(num => num % 2 === 0);

    document.getElementById("evenResult").innerText =
        "Even Numbers: " +
        (evenNumbers.length ? evenNumbers.join(", ") : "No even numbers found");
}


// =====================================
// PART 2: OBJECTS
// =====================================

// Exercise 4: Student Information
function showStudent() {
    let student = {
        name: document.getElementById("studentName").value.trim(),
        course: document.getElementById("studentCourse").value.trim(),
        year: document.getElementById("studentYear").value.trim(),
        college: document.getElementById("studentCollege").value.trim()
    };

    if (Object.values(student).some(value => value === "")) {
        document.getElementById("studentResult").innerText =
            "Please fill in all student details.";
        return;
    }

    document.getElementById("studentResult").innerText =
        "Name: " + student.name +
        " | Course: " + student.course +
        " | Year: " + student.year +
        " | College: " + student.college;
}


// Exercise 5: Count Object Properties
function showProperties() {
    let input = document.getElementById("propertyInput").value.trim();

    if (input === "") {
        document.getElementById("propertyResult").innerText =
            "Please enter property names.";
        return;
    }

    let properties = input.split(",").map(value => value.trim());

    if (properties.some(value => value === "")) {
        document.getElementById("propertyResult").innerText =
            "Please enter valid property names.";
        return;
    }

    let student = {};

    properties.forEach((property, index) => {
        student[property] = "Value " + (index + 1);
    });

    let count = Object.keys(student).length;

    document.getElementById("propertyResult").innerText =
        "Total unique properties: " + count;
}


// =====================================
// PART 3: FUNCTIONS
// =====================================

// Exercise 6: Even or Odd
function checkNumber() {
    let input = document.getElementById("numberInput").value;

    if (input.trim() === "") {
        document.getElementById("numberResult").innerText =
            "Please enter a number.";
        return;
    }

    let number = Number(input);

    if (!Number.isSafeInteger(number)) {
        document.getElementById("numberResult").innerText =
            "Please enter a valid whole number.";
        return;
    }

    if (number % 2 === 0) {
        document.getElementById("numberResult").innerText =
            number + " is an Even number.";
    } else {
        document.getElementById("numberResult").innerText =
            number + " is an Odd number.";
    }
}


// Exercise 7: Factorial Calculator
function calculateFactorial() {
    let input = document.getElementById("factorialInput").value;

    if (input.trim() === "") {
        document.getElementById("factorialResult").innerText =
            "Please enter a number.";
        return;
    }

    let number = Number(input);

    if (!Number.isSafeInteger(number) || number < 0) {
        document.getElementById("factorialResult").innerText =
            "Enter a non-negative whole number.";
        return;
    }

    if (number > 170) {
        document.getElementById("factorialResult").innerText =
            "Please enter a number between 0 and 170.";
        return;
    }

    let factorial = 1;

    for (let i = 1; i <= number; i++) {
        factorial *= i;
    }

    document.getElementById("factorialResult").innerText =
        "Factorial of " + number + " is: " + factorial;
}


// =====================================
// PART 4: DOM MANIPULATION
// =====================================

// Exercise 8: Interactive Counter
let counterValue = 0;

function increaseCounter() {
    counterValue++;
    document.getElementById("counter").innerText = counterValue;
}

function decreaseCounter() {
    counterValue--;
    document.getElementById("counter").innerText = counterValue;
}

function resetCounter() {
    counterValue = 0;
    document.getElementById("counter").innerText = counterValue;
}


// Exercise 9: Change Background Colour
function changeBackground() {
    let colors = [
        "#ffe6e6",
        "#e6f7ff",
        "#e6ffe6",
        "#fff0cc",
        "#f0e6ff",
        "#fce4ec"
    ];

    let randomColor =
        colors[Math.floor(Math.random() * colors.length)];

    document.body.style.backgroundColor = randomColor;
}


// Exercise 10: To-Do List
function addTask() {
    let taskInput = document.getElementById("taskInput");

    let task = taskInput.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");

    let taskText = document.createElement("span");
    taskText.innerText = task;

    let deleteButton = document.createElement("button");
    deleteButton.innerText = "Delete";

    deleteButton.onclick = function() {
        li.remove();
    };

    li.appendChild(taskText);
    li.appendChild(deleteButton);

    document.getElementById("taskList").appendChild(li);

    taskInput.value = "";
}
