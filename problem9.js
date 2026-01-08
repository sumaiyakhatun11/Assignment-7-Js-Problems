//Find the Factorial of a Number
// 5=5*4*3*2*1
// n! = n × (n−1) × (n−2) × ... × 2 × 1

function factorial(n) {
     if (n < 0) {
        return "Undefined for negative numbers"; 
    } 
    if (n === 0) {
        return 1; 
    }   
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

console.log("Factorial of the number is: " + factorial(5));
