// Question 2: Roll-Seed Lock

var N = parseInt(prompt("Enter N:"));
var seed = parseInt(prompt("Enter seed:"));

var current = N;

for (var i = 0; i < 3; i++) {
    if (current % 2 === 0) {
        current = Math.floor(current / 2) + seed;
    } else {
        current = current * 3 - seed;
    }
}

var finalNum = current;

if (finalNum >= 100 && finalNum <= 999) {
    var middleDigit = Math.floor(finalNum / 10) % 10;
    if (middleDigit === seed) {
        alert("YES, " + finalNum);
    } else {
        alert("NO, " + finalNum);
    }
} else {
    alert("NO, " + finalNum);
}
