// Capitalize First Letter of Each Word
function capitalizeWords(str) {
    let words = str.split(' '); 
    for (let i = 0; i < words.length; i++) {
        words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1).toLowerCase();
    }
    return words.join(' ');
}

console.log("Capitalized String: " + capitalizeWords("hello world from javascript"));