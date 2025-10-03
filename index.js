//^ question 1
// var num= +window.prompt("Enter a number");
// console.log(num);

//^ question 2
// var num= +window.prompt("Enter a number");
// if(num%3==0 && num%4==0){
//     console.log("yes");
// }
// else{
//     console.log("no");
// }

//^ question 3
// var num1= +window.prompt("Enter a number");
// var num2= +window.prompt("Enter a number");
// if(num1>num2){
//     console.log(num1);
// }
// else if(num1<num2){
//     console.log(num2);
// }
// else{
//     console.log("Both are equal");
// }

//^ question 4
// var num= +window.prompt("Enter a number");
// if(num>0){
//     console.log("Positive");
// }
// else if(num<0){
//     console.log("Negative");
// }
// else{
//     console.log("Zero");
// }

//^ question 5
// var num1= +window.prompt("Enter a number");
// var num2= +window.prompt("Enter a number");
// var num3= +window.prompt("Enter a number");
// if(num1>num2 && num1>num3){
//     console.log("max element = "+num1);
//     if(num2<num3){
//         console.log("min element = "+num2);
//     }
//     else{
//         console.log("min element = "+num3);
//     }
// }
// else if(num2>num1 && num2>num3){
//     console.log("max element = "+num2);
//     if(num1<num3){
//         console.log("min element = "+num1);
//     }
//     else{
//         console.log("min element = "+num3);
//     }
// }
// else if(num3>num1 && num3>num2){
//     console.log("max element = "+num3);
//     if(num1<num2){
//         console.log("min element = "+num1);
//     }
//     else{
//         console.log("min element = "+num2);
//     }
// }
// else{
//     console.log("All are equal");
// }

//^ question 6
// var num= +window.prompt("Enter a number");
// if(num%2==0){
//     console.log("Even");
// }
// else{
//     console.log("Odd");
// }

//^ question 7
// var char= window.prompt("Enter a character");
// switch(char){
//     case 'a':
//     case 'e':
//     case 'i':
//     case 'o':
//     case 'u':
//         console.log("Vowel");
//         break;
//     default:
//         console.log("Consonant");
// }

//^ question 8
// var num= +window.prompt("Enter a number");
// for(var i=1; i<=num; i++){
//     console.log(i);
// }

//^ question 9
// var num= +window.prompt("Enter a number");
// for(var i=1; i<=12; i++){
//     console.log(num*i);
// }

//^ question 10
// var num= +window.prompt("Enter a number");
// for(var i=1; i<=num; i++){
//     if(i%2==0){
//         console.log(i);
//     }
// }

//^ question 11
// var num1 = +window.prompt("Enter a number:");
// var num2 = +window.prompt("Enter a number:");
// var result = 1;
// for (var i = 1; i <= num2; i++) {
//     result *= num1;
// }
// console.log(num1 + " ^ " + num2 + " = " + result);

//^ question 12
// var num1= +window.prompt("Enter Marks of five subjects");
// var num2= +window.prompt("Enter Marks of five subjects");
// var num3= +window.prompt("Enter Marks of five subjects");
// var num4= +window.prompt("Enter Marks of five subjects");
// var num5= +window.prompt("Enter Marks of five subjects");
// console.log("Total Marks = "+(num1+num2+num3+num4+num5));
// console.log("Average Marks = "+(num1+num2+num3+num4+num5)/5);
// console.log("Percentage = "+((num1+num2+num3+num4+num5)/500)*100+"%");

//^ question 13
//  var month= +window.prompt("Enter a month number");
//     switch(month){
//         case 1:
//         case 3:
//         case 5:
//         case 7:
//         case 8:
//         case 10:
//         case 12:
//             console.log("Days in Month: 31 days");
//             break;
//         case 4:
//         case 6:
//         case 9:
//         case 11:
//             console.log("Days in Month: 30 days");
//             break;
//         case 2:
//             console.log("Days in Month: 28 or 29 days (leap year)");
//             break;
//         default:
//             console.log("Invalid month");
//     }

//^ question 14
// var physics   = +window.prompt("Enter marks for Physics:");
// var chemistry = +window.prompt("Enter marks for Chemistry:");
// var biology   = +window.prompt("Enter marks for Biology:");
// var maths     = +window.prompt("Enter marks for Mathematics:");
// var computer  = +window.prompt("Enter marks for Computer:");
// var totalMarks = physics + chemistry + biology + maths + computer;
// var percentage = (totalMarks / 500) * 100;
// var grade;
// if (percentage >= 90) {
//     grade = "A";
// } else if (percentage >= 80) {
//     grade = "B";
// } else if (percentage >= 70) {
//     grade = "C";
// } else if (percentage >= 60) {
//     grade = "D";
// } else if (percentage >= 40) {
//     grade = "E";
// } else {
//     grade = "F";
// }
// console.log("Percentage = " + percentage + "%");
// console.log("Grade: " + grade);

//^ question 15
//  var month= +window.prompt("Enter a month number");
//     switch(month){
//         case 1:
//         case 3:
//         case 5:
//         case 7:
//         case 8:
//         case 10:
//         case 12:
//             console.log("Days in Month: 31 days");
//             break;
//         case 4:
//         case 6:
//         case 9:
//         case 11:
//             console.log("Days in Month: 30 days");
//             break;
//         case 2:
//             console.log("Days in Month: 28 or 29 days (leap year)");
//             break;
//         default:
//             console.log("Invalid month");
//     }

//^ question 16
// var char= window.prompt("Enter a character");
// switch(char){
//     case 'a':
//     case 'e':
//     case 'i':
//     case 'o':
//     case 'u':
//         console.log("Vowel");
//         break;
//     default:
//         console.log("Consonant");
// }

//^ question 17
// var num1 = +window.prompt("Enter first number:");
// var num2 = +window.prompt("Enter second number:");
// switch (true) {
//     case (num1 > num2):
//         console.log(num1 + " is greater than " + num2);
//         break;
//     case (num1 < num2):
//         console.log(num1 + " is less than " + num2);
//         break;
//     default:
//         console.log("Both numbers are equal.");
// }

//^ question 18
//  var num = +window.prompt("Enter a number:");
//  switch (num%2) {
//      case 0:
//          console.log("even number");
//          break;
//      case 1:
//          console.log("odd number");
//          break;
//      default:
//          console.log("Invalid input.");
//  }

//^ question 19
// var num = +window.prompt("Enter a number:");
// switch (true) {
//     case (num > 0):
//         console.log("Positive number");
//         break;
//     case (num < 0):
//         console.log("Negative number");
//         break;
//     case (num == 0):
//         console.log("Zero");
//         break;
//     default:
//         console.log("Invalid number");
// }

//^ question 20
// var num1 = +window.prompt("Enter first number:");
// var operator = window.prompt("Enter operator (+, -, *, /):");
// var num2 = +window.prompt("Enter second number:");
// switch(operator) {
//     case "+":
//         console.log(num1 + " + " + num2 + " = " + (num1 + num2));
//         break;
//     case "-":
//         console.log(num1 + " - " + num2 + " = " + (num1 - num2));
//         break;
//     case "*":
//         console.log(num1 + " * " + num2 + " = " + (num1 * num2));
//         break;
//     case "/":
//         if (num2 !== 0) {
//             console.log(num1 + " / " + num2 + " = " + (num1 / num2));
//         } else {
//             console.log("Error!");
//         }
//         break;
//     default:
//         console.log("Invalid operator!");
// }
