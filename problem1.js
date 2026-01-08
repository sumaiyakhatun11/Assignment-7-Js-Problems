//Reverse a String

function reverseAString(str){
    let reversedStr = '';
    for (let i=str.length-1;i<0;i--){
        reversedStr+=str[i];
    }
    return reversedStr;
}



console.log("Reversed String: " + reverseAString("Hello World!")); 