// q: what does solid stands for?/
//test phone regex with phone with console.log
const phoneRegex = /^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/;
const phone = "123-456-7890";
console.log(phoneRegex.test(phone));
//what does solid mean in programming? SOLID is an acronym for five design principles intended to make software designs more understandable, flexible, and maintainable. The principles are:
//S - Single Responsibility Principle
//O - Open/Closed Principle
//L - Liskov Substitution Principle
//I - Interface Segregation Principle
//D - Dependency Inversion Principle
//use switch to evaluate parameter and return a value

  switch (key) {
    case value:
        
        break;
 
    default:
        break;
 }
 //test calculator function with console.log
 console.log(calculator(5, 3, '+'));    
 console.log(calculator(5, 3, '-'));
 console.log(calculator(5, 3, '*'));
 console.log(calculator(5, 3, '/'));
 //initilize two variables and swap their value without any third variable
 let a = 5;
    let b = 10;
    console.log(`Before swapping: a = ${a}, b = ${b}`);
    a = a + b; // a now becomes 15
    b = a - b; // b now becomes 5
    a = a - b; // a now becomes 10
    console.log(`After swapping: a = ${a}, b = ${b}`);  
     //initalize array with random numbers find and print its central value
     const arr = [1, 2, 3, 4, 5];
     const centralValue = arr[Math.floor(arr.length / 2)];
     console.log(`Central value: ${centralValue}`); 
     //initalize array with random numbers find and print its central value in php
     $arr = [1, 2, 3, 4, 5];
        $centralValue = $arr[floor(count($arr) / 2)];
        // echo "Central value: " . $centralValue;


