// Question 3: Mirror Corridor

function isPalindrome(n) {
    var str = n.toString();
    var rev = str.split("").reverse().join("");
    return str === rev;
}

var N = parseInt(prompt("Enter N:"));
var K = parseInt(prompt("Enter K:"));

var result = -1;

for (var X = 0; X <= 100000; X++) {
    var val = N + X;
    if (isPalindrome(val) && val % K === 0) {
        result = X;
        break;
    }
}

alert(result);
