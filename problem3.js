//Check for palindrome 

function isPalindrome(str) {
    let reversed = '';
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }   
   if (str === reversed) {
         console.log("This is a palindrome string.");
   } else {
       
        console.log("This is not a palindrome.");
   }    
}

isPalindrome("madam");



