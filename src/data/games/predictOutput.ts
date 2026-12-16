import type { PredictOutputQuestion } from "./types";

export const predictOutputQuestions: PredictOutputQuestion[] = [
  {
    id: "po-py-1",
    gameId: "predict-output",
    title: "Simple loop print",
    difficulty: 1,
    language: "python",
    code: `for i in range(3):
    print(i)`,
    options: ["0 1 2", "1 2 3", "0 1 2 3", "1 2"],
    correctIndex: 0,
    explanation: "range(3) produces 0, 1, 2. The loop prints each value on a new line in that order.",
    stepByStep: [
      "range(3) gives values 0, 1, and 2.",
      "First iteration i = 0 -> prints 0.",
      "Second i = 1 -> prints 1.",
      "Third i = 2 -> prints 2.",
    ],
    relatedTopicSlug: "complexity-basics",
  },
  {
    id: "po-js-1",
    gameId: "predict-output",
    title: "Array index",
    difficulty: 1,
    language: "javascript",
    code: `const arr = [10, 20, 30];
console.log(arr[1]);`,
    options: ["10", "20", "30", "undefined"],
    correctIndex: 1,
    explanation: "Array indices start at 0, so arr[1] is the second element: 20.",
    stepByStep: [
      "arr[0] = 10, arr[1] = 20, arr[2] = 30.",
      "console.log(arr[1]) prints 20.",
    ],
    relatedTopicSlug: "arrays",
  },
  {
    id: "po-cpp-1",
    gameId: "predict-output",
    title: "Integer division",
    difficulty: 2,
    language: "cpp",
    code: `#include <iostream>
using namespace std;
int main() {
    int a = 7, b = 2;
    cout << a / b;
    return 0;
}`,
    options: ["3.5", "3", "4", "Error"],
    correctIndex: 1,
    explanation: "With integer types, 7/2 is integer division in C++, so the fractional part is discarded: 3.",
    stepByStep: [
      "a and b are int, so a/b uses integer division.",
      "7 divided by 2 is 3 with remainder 1; integer result is 3.",
    ],
    relatedTopicSlug: "complexity-basics",
  },
  {
    id: "po-java-1",
    gameId: "predict-output",
    title: "String concatenation",
    difficulty: 1,
    language: "java",
    code: `public class Main {
  public static void main(String[] args) {
    System.out.println("2" + 3);
  }
}`,
    options: ["5", "23", "Error", "2 3"],
    correctIndex: 1,
    explanation: 'In Java, "2" is a String. Adding an int with + concatenates, so "2" + 3 becomes "23".',
    stepByStep: [
      'The left operand is the String "2".',
      "With String + number, Java converts the number to text and concatenates.",
      'Result is "23".',
    ],
  },
  {
    id: "po-c-1",
    gameId: "predict-output",
    title: "While loop count",
    difficulty: 2,
    language: "c",
    code: `#include <stdio.h>
int main() {
    int n = 1;
    while (n < 4) {
        printf("%d ", n);
        n++;
    }
    return 0;
}`,
    options: ["1 2 3", "1 2 3 4", "2 3 4", "0 1 2 3"],
    correctIndex: 0,
    explanation: "The loop runs while n < 4: prints 1,2,3 then n becomes 4 and stops.",
    stepByStep: [
      "n starts at 1 (1 < 4): print 1, n becomes 2.",
      "n is 2: print 2, n becomes 3.",
      "n is 3: print 3, n becomes 4.",
      "n is 4, not < 4, so loop ends.",
    ],
  },
];
