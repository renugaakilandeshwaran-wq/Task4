
// Create a function called welcomeUser.
//     Requirements:
// Accept name
// Print:
// Welcome Naveen
// Example:
// welcomeUser("Naveen")

function Welcome(name) {
    console.log("Welcome" + name)
}
Welcome("Naveen")


// Task 2 — Parameter + Return

// Create a function squareNumber.

// Requirements:
// Accept one number
// Return square value
// Example:
// squareNumber(5)
// Output:25
// 2.
function squareNumber(num) {
    return num * num

}
console.log(squareNumber(10));





// Task 3 — Object Function
// Create an object:


// {
//     name: "Rahul",
//         salary : 50000
// }
// Requirements:
// Create a function:
//     employeeBonus(bonus)
// Output:
// Rahul
// 55000

let emp = {

    name: "Rahul",
    salary: 50000,
    bonus: function () {
        return this.salary + 5000;
    }
};
console.log(emp.name);
console.log(emp.bonus());



// Task 4 — Scope Checking
// Inside a function:
//     Create var
//         Create let
// Create const
//     Requirements:
//         Try accessing them outside block
// Observe which works and which gives error

// function scopecheck() {
//     var stdname = "reena";
//     {
//         let age = 21;

//         const city = "chennai"

//         console.log("Inside Block");
//         console.log(stdname);
//         console.log(age);
//         console.log(city);
//     }
//     console.log("out block but inside function:");
//     console.log(stdname);
//     console.log(age);
//     console.log(city);

// }
// scopecheck();




// Task 5 — Arrow Function

// Convert this into arrow function:

// function add(a, b) {
//     console.log(a + b);
// }

const addi = (c, d) => {
    console.log(c + d);

};
addi(10, 20)


// Task 6 — Callback Function
// Create:

// multiply
// calculator
// Requirements:
// calculator should accept:
// callback function
//     two numbers
// Example:
// calculator(multiply, 5, 2)
// Output:
// 10

function fun1() {
    console.log(2 * 3)
};
function fun2() {
    console.log(5 * 2);

};
fun1(fun2());

// Task 7 — Generator Function
// Create generator function offers.
// Requirements:
// Yield:
// "50% OFF"
// "Free Delivery"
// "Cashback"
// Use:
// next()
// to print values one by one.

function* offers() {
    yield "50 % OFF"
    yield "Free Delivery"
    yield "Cashback"

}
let offer = offers();
console.log(offer.next().value);
console.log(offer.next().value);
console.log(offer.next().value);


//     Task 8 — Default Parameter


// Create:
// student(name, course = "JavaScript")
// Requirements:
// If course not passed,
// default should become "JavaScript".
function student(name, course = "javascript") {
    console.log("name:", name);
    console.log("course:", course);
};
student("Reena");
student("arun", "python");


//     Task 9 — Currying
// Create currying function for multiplication.
//     Example:
//     multi(2)(3)(4)
// Output:
// 24

function multi(a1) {
    return function (a2) {
        return function (a3) {
            return a1 * a2 * a3;
        };
    };
};
console.log(multi(3)(4)(5));


// Task 10 — Spread Operator
// Merge these arrays:
let num1 = [1, 2, 3];
let num2 = [4, 5, 6];
let result = [...num1, ...num2];
console.log(result);

// Final Output:
// [1, 2, 3, 4, 5, 6]

// Task 11 — Object Spread
// Merge two objects:
let object1 = { name: "Navi" };
let object2 = { role: "Developer" };
let output = { ...object1, ...object2 };
console.log(output);

// Final Output:
// {
//     name: "Navi",
//         role: "Developer"
// }


// Task 12 — Rest Operator
// Create function:
//     numbers(...num)
// Requirements:
// Print all numbers
// Print total sum
// Example:
// numbers(1, 2, 3, 4)
// Output:
// [1, 2, 3, 4]
// 10

function numbers(...num) {
    console.log(num);
    let sum = 0;
    for (let i = 0; i < num.length; i++) {
        sum += num[i];
    }
    console.log(sum);

}

numbers(5, 20, 30, 40);

// Mini Challenge 🔥
// Create one small Student Management System using:
// function
//     callback
// object
// array
// spread operator
// rest operator
// Features:
// Add student
// Print students
// Calculate marks
// Add bonus marks
// //let students = [];


let students = [];

function addstudent(name, marks) {

    let student = {
        name: name,
        marks: marks
    };


    students = [...students, student];
}


function CalculateMarks(student, callback) {
    callback(student);
}


function addbonus(student, bonus) {
    student.marks += bonus;
}


function printstudents(...allstudents) {

    allstudents.forEach((student) => {

        console.log("Name:", student.name);
        console.log("Marks:", student.marks);
        console.log("----------------");

    });

}

addstudent("Reena", 80);
addstudent("Meena", 70);


students.forEach((student) => {

    CalculateMarks(student, function (stu) {

        addbonus(stu, 5);

    });

});


printstudents(...students);