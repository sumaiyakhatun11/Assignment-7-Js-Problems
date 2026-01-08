//find max number in array
function findMaxNumber(arr) {
    if (arr.length === 0) {
        return null; 
    }

    let maxNum = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > maxNum) {
            maxNum = arr[i];
        }   
    }
    return maxNum;
}
console.log("Maximum Number: " + findMaxNumber([3, 5, 17, 25, 8]));
