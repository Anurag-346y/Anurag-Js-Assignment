# JS-Assignment
**Course:** Fundamentals of Web Design – CSE 106  
**Assignment:** 4  

---

## Repository Structure

```
JS-Assignment/
├── question1.js   – Digit Gatekeeper
├── question2.js   – Roll-Seed Lock
├── question3.js   – Mirror Corridor
├── question4.js   – Fare Calculator
├── question5.js   – Skipping Numbers
├── question6.js   – Contest Score Judge
└── README.md
```

---

## Question 1 – Digit Gatekeeper

**Approach:**  
Loop through every integer x from L to R. For each x, check three conditions:
1. x is divisible by K
2. x contains no digit 0 (checked digit by digit using % 10)
3. The sum of digits of x is a prime number (primality checked by trial division up to √n)

If all conditions pass, increment the count.

**Time Complexity:** O((R − L) × d × √S) where d = number of digits, S = max digit sum (~54 for 10⁶)  
**Space Complexity:** O(1)

---

## Question 2 – Roll-Seed Lock

**Approach:**  
Starting with N, apply the transformation exactly 3 times:
- If current is even → current = current / 2 + seed
- If current is odd  → current = current × 3 − seed

After 3 steps, check if the result is between 100–999 AND its middle digit equals seed.

**Time Complexity:** O(1) – fixed 3 iterations  
**Space Complexity:** O(1)

---

## Question 3 – Mirror Corridor

**Approach:**  
Iterate X from 0 to 100000. For each X, compute val = N + X and check:
1. val is a palindrome (convert to string, compare with its reverse)
2. val is divisible by K

Return the first X that satisfies both. If none found, return -1.

**Time Complexity:** O(100000 × d) where d = number of digits  
**Space Complexity:** O(d) for string conversion

---

## Question 4 – Fare Calculator

**Approach:**  
Apply fare rules in strict order as given:
1. fare = base + 7 × distance
2. If minutesLate > 15, add 20
3. If distance > 10, add floor(10% of current fare)
4. If seed is odd, subtract seed; else add seed
5. Round up to the nearest multiple of 5 using: fare + (5 − fare % 5) if fare % 5 ≠ 0

**Time Complexity:** O(1)  
**Space Complexity:** O(1)

---

## Question 5 – Skipping Numbers

**Approach:**  
Set divisor = seed + 2. Increment m one by one. If m is NOT divisible by divisor, add it to the running sum. Stop as soon as sum ≥ N. Output both m and sum.

**Time Complexity:** O(m) where m is the answer (at most a bit above √(2N))  
**Space Complexity:** O(1)

---

## Question 6 – Contest Score Judge

**Approach:**  
1. Compute score = 3a + b − 2c
2. If score < 0, set to 0
3. If total questions (a + b + c) > 50, subtract 10
4. If score < 0 again after penalty, set to 0
5. Print PASS if score ≥ 60, else FAIL

**Time Complexity:** O(1)  
**Space Complexity:** O(1)

---

## Notes

- All solutions use `var` (no `let` or `const`) as per instructions.
- Input is taken via `prompt()` and output via `alert()` as required.
- No answers are hardcoded; all logic is computed dynamically.
