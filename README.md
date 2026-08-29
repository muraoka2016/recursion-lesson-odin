# Studying Recursion: Fibonacci & Merge Sort in JavaScript

This repository is dedicated to my personal study and deep dive into the concepts of **Recursion** and **Divide and Conquer** algorithms using JavaScript.

Understanding recursion can be mind-bending at first, so this project serves as a practical playground to document how functions break down complex problems into smaller, manageable layers by calling themselves.

---

## 🧠 Core Concepts Learned

Every recursive function in this project is built upon two non-negotiable rules to prevent stack overflows and memory crashes:

1. **Base Case:** The crucial stop condition that exits the recursion.
2. **Recursive Case:** The logic where the function shrinks the problem and calls itself again.

---

## 🚀 Algorithms Implemented

### 1. Fibonacci Sequence (`fibonacciRec`)

A recursive approach to generating the classic Fibonacci sequence. Instead of using a traditional `for` loop that increments forward, this function works backward through the call stack to fetch previous values, dynamically assembling the array from the bottom up.

- **Key Challenge Solved:** Managing proper memory allocation by ensuring the base cases strictly return pre-populated arrays so subsequent array length calculations do not fail with `undefined` errors.

### 2. Merge Sort (`mergeSortRec`)

The ultimate poster child for the _Divide and Conquer_ methodology. This script replaces complex, multi-layered loops with elegant recursive calls by doing two things:

- **Dividing:** Repetitively splitting an unsorted array into halves until single-element arrays are isolated (since an array with one element is inherently sorted).
- **Merging:** Utilizing a separate helper function to compare, sort, and stitch those smaller arrays back together without leaving any numbers behind.

---

## 🛠️ How to Run and Test

You can easily test these implementations by copying the code into your browser's console (F12) or running them via Node.js in your terminal.

```bash
# Clone this repository
git clone https://github.com/muraoka2016/recursion-lesson-odin.git

# Navigate to the folder
cd recursion-study

# Run the files using Node.js
node fibonacci.js
node mergeSort.js
```

### Example Test Outputs

- **Fibonacci (5 terms):** `0, 1, 1, 2, 3`
- **Merge Sort Output:** Transforms an unsorted array like `[4, 3, 2, 1]` into a perfectly ordered `[1, 2, 3, 4]`.

---

## 💭 Reflections on Loops vs. Recursion

While loops (`for`, `while`) are highly memory-efficient and generally faster for linear data processing, this study proved that recursion is a powerful tool for complex, branching structures. It shifts the burden of index tracking to the computer's Call Stack, leading to cleaner, more readable, and highly maintainable code when dealing with non-linear logic.
