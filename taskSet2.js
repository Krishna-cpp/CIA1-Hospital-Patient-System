/*
Name: Krishna Kumar
Register No: 2460394
Class: 5BTCS A
University Name : Christ University 

CIA - 1 Practical
Hospital Patient System

Attempted Tasks:
Task 1, Task 2, Task 3, Task 4, Task 5,
Task 6, Task 7, Task 8, Task 9, Task 10
*/



// Task 1 - Welcome Message


console.log("========== Task 1 ==========");
console.log("Welcome to Hospital Patient System");

/*
Output:
========== Task 1 ==========
Welcome to Hospital Patient System
*/



// Task 2 - Declare and Update Variables


console.log("\n========== Task 2 ==========");

let systemName = "Hospital Patient System";
let totalPatients = 4;

totalPatients = 5;

console.log("System Name :", systemName);
console.log("Total Patients :", totalPatients);

/*
Output:
System Name : Hospital Patient System
Total Patients : 5
*/


// Task 3 - Identify Datatypes


console.log("\n========== Task 3 ==========");

let patientAge = 22;
let patientName = "Krishna";
let isAdmitted = true;

console.log(typeof patientAge);
console.log(typeof patientName);
console.log(typeof isAdmitted);

/*
Output:
number
string
boolean
*/


// Task 4 - Perform a Calculation


console.log("\n========== Task 4 ==========");

let age1 = 22;
let age2 = 15;

let ageDifference = age1 - age2;

console.log("Age Difference =", ageDifference);

/*
Output:
Age Difference = 7
*/



// Task 5 - Classify a Record

console.log("\n========== Task 5 ==========");

if (patientAge >= 18) {
    console.log(patientName + " is an Adult");
}
else {
    console.log(patientName + " is a Minor");
}

/*
Output:
Rahul is an Adult
*/



// Task 6 - Iterate Over Records

console.log("\n========== Task 6 ==========");

// creating patient records

let patients = [

    {
        id: 101,
        name: "Krishna",
        age: 22,
        disease: "Fever"
    },

    {
        id: 102,
        name: "Alisha",
        age: 17,
        disease: "Cold"
    },

    {
        id: 103,
        name: "Mithun",
        age: 30,
        disease: "Diabetes"
    },

    {
        id: 104,
        name: "Aman",
        age: 25,
        disease: "Headache"
    }

];

for (let i = 0; i < patients.length; i++) {

    console.log(
        patients[i].id,
        patients[i].name,
        patients[i].age,
        patients[i].disease
    );

}

/*
Sample Output

101 Krishna 22 Fever
102 Alisha 17 Cold
103 Mithun 30 Diabetes
104 Aman 25 Headache
*/


// Task 7 - Skip or Stop Early


console.log("\n========== Task 7 ==========");

// skipping minors

for (let i = 0; i < patients.length; i++) {

    if (patients[i].age < 18) {
        continue;
    }

    console.log(patients[i].name + " - " + patients[i].age);

}

/*
Output

Krishna - 22
Mithun - 30
Aman - 25
*/


// Task 8 - Add & Find


console.log("\n========== Task 8 ==========");

// adding one more patient
patients.push({
    id: 105,
    name: "Kiran",
    age: 35,
    disease: "Asthma"
});

console.log("Patient Added Successfully");

let highestAge = patients[0];

for(let i=1;i<patients.length;i++){

    if(patients[i].age > highestAge.age){

        highestAge = patients[i];

    }

}

console.log("Oldest Patient :", highestAge.name);
console.log("Age :", highestAge.age);

/*
Output

Patient Added Successfully
Oldest Patient : Kiran
Age : 35
*/


// Task 9 - Remove & Sort


console.log("\n========== Task 9 ==========");

// removing last patient

patients.pop();

console.log("Last Patient Removed");

// sorting by age

patients.sort(function (a, b) {
    return a.age - b.age;
});

console.log("Patients Sorted By Age");

for(let i=0;i<patients.length;i++){

    console.log(patients[i].name + " - " + patients[i].age);

}

/*
Sample Output

Last Patient Removed
Patients Sorted By Age

Alisha - 17
Krishna - 22
Aman - 25
Mithun - 30
*/


// Task 10 - Create and Print an Object


console.log("\n========== Task 10 ==========");

let patient = {

    id:201,
    name:"Rohit",
    age:28,
    gender:"Male",
    disease:"Viral Fever"

};

console.log("Patient ID :", patient.id);
console.log("Name :", patient.name);
console.log("Age :", patient.age);
console.log("Gender :", patient.gender);
console.log("Disease :", patient.disease);

/*
Output

Patient ID : 201
Name : Rohit
Age : 28
Gender : Male
Disease : Viral Fever
*/
