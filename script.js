// P1: Check Even or OddWrite a function checkEvenOdd(num) that prints:

// "Even" if the number is even
// "Odd" if the number is odd

let check = prompt("Check even odd numaber");
function evenodd (num) {
    if(num % 2 === 0){
    console.log("even");
    }else{
        console.log("odd");
        
    }
    return num;
}
console.log(evenodd(2,0));


// P2: Calculate Square 

// Create a function square(n) that returns the square of a number.

let calculate = prompt("Square n");
function  Square(n) {
    console.log(n*n);
    
    return n*n;
}
console.log(Square(5,5));



// P3: Print Table of a Number

//   Create a function printTable(n) that prints the multiplication table of the number up to 10.  


let Print = prompt("Table of a Number");

function table(numb) {
    
    for (let i = 1; i <= 10; i++){
    console.log(`${numb} X ${i} = ${numb*i}`);
    
          
    }
    
}

console.log(table(3));


// P4: Find the Maximum of Two NumbersCreate a function findMax(a, b) that returns the larger of two numbers.

let find = prompt("Find Max Number");
function Maximum(a,b) {
    if (a > b) {
        return a;
    }
}
console.log(Maximum(60,30));

// P5:  Check if Number is Positive, Negative, or ZeroWrite a function checkNumber(num) that logs

let num = prompt("Check Postive or Negative Number");

function checknumber(numb) {
    if(numb > 0){
    console.log("Positive");
    }else if(numb < 0){
    console.log("Negative");
    }else if(numb == 0){
        console.log("ZERO");
    }else{
        console.log("Zero");
    }
    return numb;
}
console.log(checknumber(50));
console.log(checknumber(-2));
console.log(checknumber(0));

