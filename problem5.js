//Remove Duplicates from an Array

// [1,2,2,3,4,4,5,1,3]
//[1,2,3,4,5]

function removeDuplicates(arr) {
    let uniqueArr = [];
    for (let i = 0; i < arr.length; i++) {
        if (!uniqueArr.includes(arr[i])) {
            uniqueArr.push(arr[i]);
        }
    }
    return uniqueArr;
}
console.log("Array after removing duplicates: " + removeDuplicates([1, 2, 2, 3, 4, 4, 5]));