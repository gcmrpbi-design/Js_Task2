// ======================================================
// Task 1: Student Result Checker
// ======================================================
{
    let marks = 75;

    let result = (marks >= 35) ? "Pass" : "Fail";
    console.log("Result: " + result);

    if (marks >= 90) {
        console.log("Grade A");
    } else if (marks >= 75) {
        console.log("Grade B");
    } else if (marks >= 60) {
        console.log("Grade C");
    } else {
        console.log("No Grade");
    }
}

// ======================================================
// Task 2: Employee Bonus Calculator
// ======================================================
{
    let salary = 25000;
    let bonus = salary * 10 / 100;
    let finalSalary = salary + bonus;

    console.log("Original Salary : " + salary);
    console.log("Bonus : " + bonus);
    console.log("Final Salary : " + finalSalary);
}

// ======================================================
// Task 3: User Login Validation
// ======================================================
{
    let email = "admin@gmail.com";
    let password = "12345";

    if (email === "admin@gmail.com" && password === "12345") {
        console.log("Login Success");
    } else {
        console.log("Login Failed");
    }

    email = "admin@gmail.com";
    password = "54321";

    if (email === "admin@gmail.com" && password === "12345") {
        console.log("Login Success");
    } else {
        console.log("Login Failed");
    }
}

// ======================================================
// Task 4: Product Discount Calculator
// ======================================================
{
    let price = 2000;

    let discount = (price > 1000) ? price * 20 / 100 : 0;
    let finalAmount = price - discount;

    console.log("Original Price : " + price);
    console.log("Discount : " + discount);
    console.log("Final Amount : " + finalAmount);
}

// ======================================================
// Task 5: Array Product Management
// ======================================================
{
    let products = ["Laptop", "Mobile", "Mouse", "Keyboard"];

    console.log("First Product : " + products[0]);
    console.log("Last Product : " + products[products.length - 1]);
    console.log("Total Products : " + products.length);
}

// ======================================================
// Task 6: Employee Object
// ======================================================
{
    let employee = {
        name: "G Chandra Mohan Reddy",
        department: "Development",
        salary: 30000
    };

    console.log("Employee Details:", employee);
    console.log("Employee Name : " + employee.name);
    console.log("Salary : " + employee.salary);
}

// ======================================================
// Task 7: E-Commerce Cart Total
// ======================================================
{
    let shirt = 500;
    let pant = 1000;
    let shoe = 1500;

    let totalBill = shirt + pant + shoe;
    let discount = totalBill * 10 / 100;
    let finalAmount = totalBill - discount;

    console.log("Total Bill : " + totalBill);
    console.log("Discount : " + discount);
    console.log("Final Amount : " + finalAmount);
}

// ======================================================
// Task 8: Age Eligibility Checker
// ======================================================
{
    let age = 20;

    if (age >= 18) {
        console.log("Eligible to Vote");
    } else {
        console.log("Not Eligible to Vote");
    }
}

// ======================================================
// Task 9: Increment Decrement Practice
// ======================================================
{
    let a = 10;

    console.log("Initial Value : " + a);

    a++;
    console.log("After a++ : " + a);

    ++a;
    console.log("After ++a : " + a);

    a--;
    console.log("After a-- : " + a);

    --a;
    console.log("After --a : " + a);
}

// ======================================================
// Task 10: Mini Employee Attendance System
// ======================================================
{
    let isPresent = true;
    let completedTask = true;

    if (isPresent && completedTask) {
        console.log("Eligible for Salary");
    } else {
        console.log("Not Eligible");
    }
}

{
    let isPresent = true;
    let completedTask = false;

    if (isPresent && completedTask) {
        console.log("Eligible for Salary");
    } else {
        console.log("Not Eligible");
    }
}

// ======================================================
// Bonus Company-Level Task
// ======================================================
{
    let employee = {
        id: 101,
        name: "Chandra Mohan Reddy",
        department: "Development",
        salary: 35000,
        experience: 2
    };

    console.log("Employee ID : " + employee.id);
    console.log("Employee Name : " + employee.name);
    console.log("Department : " + employee.department);
    console.log("Salary : " + employee.salary);
    console.log("Experience : " + employee.experience + " Years");

    let bonus = employee.salary * 10 / 100;
    let finalSalary = employee.salary + bonus;

    console.log("Bonus : " + bonus);
    console.log("Final Salary : " + finalSalary);

    let performance = (employee.experience >= 2) ? "Good" : "Average";

    console.log("Performance Status : " + performance);
}