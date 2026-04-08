// Question 6: Contest Score Judge

var a = parseInt(prompt("Enter correct answers (a):"));
var b = parseInt(prompt("Enter partially correct answers (b):"));
var c = parseInt(prompt("Enter wrong answers (c):"));

var score = 3 * a + b - 2 * c;

if (score < 0) {
    score = 0;
}

if (a + b + c > 50) {
    score -= 10;
}

// Re-check if score goes below 0 after penalty
if (score < 0) {
    score = 0;
}

var status = score >= 60 ? "PASS" : "FAIL";

alert(score + ", " + status);
